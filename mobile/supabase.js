import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import { createClient } from '@supabase/supabase-js';

const expoExtra = Constants.expoConfig?.extra ?? {};
const env = {
  SUPABASE_URL: expoExtra.SUPABASE_URL ?? process.env.SUPABASE_URL,
  SUPABASE_ANON_KEY: expoExtra.SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY,
};

const SUPABASE_URL = typeof env.SUPABASE_URL === 'string'
  ? env.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '')
  : undefined;
const SUPABASE_ANON_KEY = env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    'Missing Supabase environment variables. Please set SUPABASE_URL and SUPABASE_ANON_KEY.'
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
