// Optional API server for custom endpoints
// This is only needed if you want custom backend logic beyond Supabase

import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Supabase client (use service role for admin operations)
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Example: Get household statistics
app.get('/api/household/:householdId/stats', async (req, res) => {
  const { householdId } = req.params;

  try {
    // Get counts
    const [groceries, tasks, events] = await Promise.all([
      supabase.from('groceries').select('*', { count: 'exact', head: true }).eq('household_id', householdId),
      supabase.from('tasks').select('*', { count: 'exact', head: true }).eq('household_id', householdId),
      supabase.from('events').select('*', { count: 'exact', head: true }).eq('household_id', householdId),
    ]);

    res.json({
      groceries: groceries.count || 0,
      tasks: tasks.count || 0,
      events: events.count || 0,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Example: Bulk operations
app.post('/api/household/:householdId/clear-completed', async (req, res) => {
  const { householdId } = req.params;

  try {
    // Delete completed groceries and tasks
    await Promise.all([
      supabase.from('groceries').delete().eq('household_id', householdId).eq('checked', true),
      supabase.from('tasks').delete().eq('household_id', householdId).eq('completed', true),
    ]);

    res.json({ success: true });
  } catch (error) {
    console.error('Error clearing completed items:', error);
    res.status(500).json({ error: 'Failed to clear completed items' });
  }
});

// Example: Generate shopping list report
app.get('/api/household/:householdId/shopping-list/export', async (req, res) => {
  const { householdId } = req.params;

  try {
    const { data: groceries } = await supabase
      .from('groceries')
      .select('*')
      .eq('household_id', householdId)
      .eq('checked', false)
      .order('category');

    // Generate text format
    let output = 'HomeBase Shopping List\n';
    output += '======================\n\n';

    const categories = [...new Set(groceries?.map(g => g.category) || [])];
    
    categories.forEach(category => {
      output += `${category.toUpperCase()}\n`;
      groceries
        ?.filter(g => g.category === category)
        .forEach(item => {
          output += `  ☐ ${item.item_name}`;
          if (item.quantity) output += ` (${item.quantity})`;
          output += '\n';
        });
      output += '\n';
    });

    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', 'attachment; filename="shopping-list.txt"');
    res.send(output);
  } catch (error) {
    console.error('Error generating shopping list:', error);
    res.status(500).json({ error: 'Failed to generate shopping list' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 API server running on port ${PORT}`);
});
