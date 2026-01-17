// Supabase database types
// Generated from my-jarvis-web Supabase schema

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      signup_codes: {
        Row: {
          code: string
          created_at: string | null
          expires_at: string | null
          id: string
          status: string
          used_at: string | null
          user_id: string | null
          waiting_list_id: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          status?: string
          used_at?: string | null
          user_id?: string | null
          waiting_list_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          status?: string
          used_at?: string | null
          user_id?: string | null
          waiting_list_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "signup_codes_waiting_list_id_fkey"
            columns: ["waiting_list_id"]
            isOneToOne: false
            referencedRelation: "waiting_list"
            referencedColumns: ["id"]
          },
        ]
      }
      user_instances: {
        Row: {
          created_at: string | null
          fly_app_name: string
          fly_app_url: string
          id: string
          last_accessed: string | null
          provisioned_at: string | null
          status: string
          user_id: string | null
          waiting_list_id: string | null
          password: string | null
          agent_version: string | null
        }
        Insert: {
          created_at?: string | null
          fly_app_name: string
          fly_app_url: string
          id?: string
          last_accessed?: string | null
          provisioned_at?: string | null
          status: string
          user_id?: string | null
          waiting_list_id?: string | null
          password?: string | null
          agent_version?: string | null
        }
        Update: {
          created_at?: string | null
          fly_app_name?: string
          fly_app_url?: string
          id?: string
          last_accessed?: string | null
          provisioned_at?: string | null
          status?: string
          user_id?: string | null
          waiting_list_id?: string | null
          password?: string | null
          agent_version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_instances_waiting_list_id_fkey"
            columns: ["waiting_list_id"]
            isOneToOne: false
            referencedRelation: "waiting_list"
            referencedColumns: ["id"]
          },
        ]
      }
      waiting_list: {
        Row: {
          about: string | null
          email: string
          id: string
          name: string
          notes: string | null
          signup_date: string | null
          status: string
        }
        Insert: {
          about?: string | null
          email: string
          id?: string
          name: string
          notes?: string | null
          signup_date?: string | null
          status?: string
        }
        Update: {
          about?: string | null
          email?: string
          id?: string
          name?: string
          notes?: string | null
          signup_date?: string | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Helper types for easier access
export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']

export type UserInstance = Tables<'user_instances'>
export type WaitingList = Tables<'waiting_list'>
export type SignupCode = Tables<'signup_codes'>
