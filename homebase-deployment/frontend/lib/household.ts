// lib/household.ts
// Utility functions for household creation and management

import { createClient as createServerClient } from '@/lib/supabase/server'
import { createClient as createBrowserClient } from '@/lib/supabase/client'

export type HouseholdData = {
  id: string
  name: string
  invite_code: string
}

/**
 * Creates a new household for the user (Server-side)
 */
export async function createHousehold(name: string): Promise<HouseholdData | null> {
  const supabase = await createServerClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Create household
  const { data: household, error: householdError } = await supabase
    .from('households')
    .insert({ name })
    .select()
    .single()

  if (householdError || !household) {
    console.error('Error creating household:', householdError)
    return null
  }

  // Update user's profile with household_id
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ household_id: household.id })
    .eq('id', user.id)

  if (profileError) {
    console.error('Error updating profile:', profileError)
    return null
  }

  return household
}

/**
 * Joins an existing household using an invite code (Server-side)
 */
export async function joinHousehold(inviteCode: string): Promise<HouseholdData | null> {
  const supabase = await createServerClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Find household by invite code
  const { data: household, error: householdError } = await supabase
    .from('households')
    .select()
    .eq('invite_code', inviteCode.toUpperCase())
    .single()

  if (householdError || !household) {
    console.error('Invalid invite code:', householdError)
    return null
  }

  // Update user's profile with household_id
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ household_id: household.id })
    .eq('id', user.id)

  if (profileError) {
    console.error('Error joining household:', profileError)
    return null
  }

  return household
}

/**
 * Gets the current user's household (Server-side)
 */
export async function getUserHousehold(): Promise<HouseholdData | null> {
  const supabase = await createServerClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('household_id')
    .eq('id', user.id)
    .single()

  if (!profile?.household_id) return null

  const { data: household } = await supabase
    .from('households')
    .select()
    .eq('id', profile.household_id)
    .single()

  return household
}

/**
 * Client-side version: Creates a new household
 */
export async function createHouseholdClient(name: string): Promise<HouseholdData | null> {
  const supabase = createBrowserClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: household, error: householdError } = await supabase
    .from('households')
    .insert({ name })
    .select()
    .single()

  if (householdError || !household) {
    console.error('Error creating household:', householdError)
    return null
  }

  const { error: profileError } = await supabase
    .from('profiles')
    .update({ household_id: household.id })
    .eq('id', user.id)

  if (profileError) {
    console.error('Error updating profile:', profileError)
    return null
  }

  return household
}

/**
 * Client-side version: Joins an existing household
 */
export async function joinHouseholdClient(inviteCode: string): Promise<HouseholdData | null> {
  const supabase = createBrowserClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: household, error: householdError } = await supabase
    .from('households')
    .select()
    .eq('invite_code', inviteCode.toUpperCase())
    .single()

  if (householdError || !household) {
    console.error('Invalid invite code:', householdError)
    return null
  }

  const { error: profileError } = await supabase
    .from('profiles')
    .update({ household_id: household.id })
    .eq('id', user.id)

  if (profileError) {
    console.error('Error joining household:', profileError)
    return null
  }

  return household
}
