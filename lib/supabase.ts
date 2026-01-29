import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Check if we have valid Supabase credentials
const isValidSupabaseConfig = supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl !== 'https://demo.supabase.co' && 
  supabaseAnonKey !== 'demo_key'

export const supabase = isValidSupabaseConfig 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export const isSupabaseConfigured = isValidSupabaseConfig

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          role: 'student' | 'instructor' | 'admin'
          first_name: string
          last_name: string
          phone: string | null
          location_id: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
      }
      students: {
        Row: {
          id: string
          user_id: string
          student_number: string
          program_id: string
          enrollment_date: string
          total_hours_flown: number
          medical_expiration: string | null
          status: 'active' | 'on_hold' | 'graduated' | 'withdrawn'
          created_at: string
        }
      }
      flights: {
        Row: {
          id: string
          student_id: string
          instructor_id: string
          aircraft_id: string
          scheduled_time: string
          duration_minutes: number
          flight_type: string
          status: 'scheduled' | 'completed' | 'cancelled'
          created_at: string
        }
      }
      aircraft: {
        Row: {
          id: string
          tail_number: string
          model: string
          location_id: string
          status: 'available' | 'maintenance' | 'in_flight'
          hourly_rate: number
        }
      }
    }
  }
}

// Helper functions for authentication
export async function signUp(email: string, password: string, metadata: any) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }
  return await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata
    }
  })
}

export async function signIn(email: string, password: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }
  return await supabase.auth.signInWithPassword({
    email,
    password,
  })
}

export async function signOut() {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }
  return await supabase.auth.signOut()
}

export async function getCurrentUser() {
  if (!supabase) {
    return { data: { user: null }, error: new Error('Supabase not configured') }
  }
  return await supabase.auth.getUser()
}

export async function resetPassword(email: string) {
  if (!supabase) {
    throw new Error('Supabase not configured')
  }
  return await supabase.auth.resetPasswordForEmail(email)
}
