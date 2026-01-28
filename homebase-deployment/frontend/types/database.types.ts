// types/database.types.ts
// Auto-generated types for Supabase database schema

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      households: {
        Row: {
          id: string
          name: string
          invite_code: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          invite_code?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          invite_code?: string
          created_at?: string
          updated_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          household_id: string | null
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          household_id?: string | null
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          household_id?: string | null
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          household_id: string
          title: string
          description: string | null
          completed: boolean
          priority: 'low' | 'medium' | 'high'
          assigned_to: string | null
          created_by: string | null
          due_date: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          household_id: string
          title: string
          description?: string | null
          completed?: boolean
          priority?: 'low' | 'medium' | 'high'
          assigned_to?: string | null
          created_by?: string | null
          due_date?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          household_id?: string
          title?: string
          description?: string | null
          completed?: boolean
          priority?: 'low' | 'medium' | 'high'
          assigned_to?: string | null
          created_by?: string | null
          due_date?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      groceries: {
        Row: {
          id: string
          household_id: string
          item_name: string
          category: 'produce' | 'dairy' | 'pantry' | 'meat' | 'frozen' | 'bakery' | 'other'
          quantity: string | null
          checked: boolean
          added_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          household_id: string
          item_name: string
          category?: 'produce' | 'dairy' | 'pantry' | 'meat' | 'frozen' | 'bakery' | 'other'
          quantity?: string | null
          checked?: boolean
          added_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          household_id?: string
          item_name?: string
          category?: 'produce' | 'dairy' | 'pantry' | 'meat' | 'frozen' | 'bakery' | 'other'
          quantity?: string | null
          checked?: boolean
          added_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      events: {
        Row: {
          id: string
          household_id: string
          title: string
          description: string | null
          event_type: 'appointment' | 'chore' | 'social' | 'reminder' | 'other'
          color: string
          start_time: string
          end_time: string | null
          all_day: boolean
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          household_id: string
          title: string
          description?: string | null
          event_type?: 'appointment' | 'chore' | 'social' | 'reminder' | 'other'
          color?: string
          start_time: string
          end_time?: string | null
          all_day?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          household_id?: string
          title?: string
          description?: string | null
          event_type?: 'appointment' | 'chore' | 'social' | 'reminder' | 'other'
          color?: string
          start_time?: string
          end_time?: string | null
          all_day?: boolean
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      user_preferences: {
        Row: {
          user_id: string
          accent_color: string
          theme: string
          notifications_enabled: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          accent_color?: string
          theme?: string
          notifications_enabled?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          accent_color?: string
          theme?: string
          notifications_enabled?: boolean
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
