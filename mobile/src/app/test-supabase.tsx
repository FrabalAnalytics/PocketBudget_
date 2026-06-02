import React, { useEffect, useState } from 'react';
import { Button, View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { supabase } from '../../supabase';

export default function TestSupabaseScreen() {
  const [loading, setLoading] = useState(true);
  const [sessionInfo, setSessionInfo] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function check() {
    setLoading(true);
    setError(null);
    try {
      // Check auth session
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) {
        setError(sessionError.message || 'Auth session error');
        setSessionInfo(null);
      } else {
        setSessionInfo(sessionData);
      }
    } catch (e: any) {
      setError(e.message || String(e));
      setSessionInfo(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    check();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Supabase Test</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Client initialized:</Text>
        <Text style={styles.value}>{supabase ? 'yes' : 'no'}</Text>
      </View>

      {loading ? (
        <ActivityIndicator />
      ) : error ? (
        <Text style={styles.error}>Error: {error}</Text>
      ) : (
        <View>
          <Text style={styles.label}>Session:</Text>
          <Text selectable style={styles.value}>
            {JSON.stringify(sessionInfo, null, 2)}
          </Text>
        </View>
      )}

      <View style={styles.actions}>
        <Button title="Re-check" onPress={check} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  label: { fontWeight: '600' },
  value: { marginTop: 4 },
  error: { color: 'red', marginTop: 8 },
  actions: { marginTop: 16 },
});
