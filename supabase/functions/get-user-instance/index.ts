// supabase/functions/get-user-instance/index.ts
// Edge function to lookup user's Fly.io instance URL
// This is called after successful authentication to get the user's personal backend URL

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { userId } = await req.json();

    if (!userId) {
      return new Response(
        JSON.stringify({ error: 'userId is required' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Create Supabase client with service role key for admin access
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    // Lookup user's Fly instance
    const { data, error } = await supabase
      .from('user_instances')
      .select('fly_app_url, fly_app_name, status')
      .eq('user_id', userId)
      .eq('status', 'active')
      .single();

    if (error || !data) {
      console.log(`No active instance found for user ${userId}:`, error?.message);
      return new Response(
        JSON.stringify({ error: 'No active instance found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    // Update last_accessed timestamp
    await supabase
      .from('user_instances')
      .update({ last_accessed: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('status', 'active');

    console.log(`Found instance for user ${userId}: ${data.fly_app_name}`);

    return new Response(
      JSON.stringify({
        fly_app_url: data.fly_app_url,
        fly_app_name: data.fly_app_name
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );

  } catch (err) {
    console.error('Error in get-user-instance:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
