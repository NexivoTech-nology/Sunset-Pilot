import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('instructors')
      .select(`
        *,
        user:users!instructors_user_id_fkey (
          first_name,
          last_name,
          email
        )
      `)
      .eq('available', true)

    if (error) throw error

    return NextResponse.json({ instructors: data })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
