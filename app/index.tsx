import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'dark';
  const theme = Colors[colorScheme];

  const handleLogin = () => {
    // In a real app we'd validate, then go to tabs
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.logo, { color: theme.tint }]}>MANGALAM</Text>
          <Text style={[styles.logoYear, { color: theme.text }]}>2026</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>Student Gateway</Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[styles.title, { color: theme.text }]}>Login to Continue</Text>
          
          <Text style={[styles.label, { color: theme.text }]}>Student ID or Email</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]} 
            placeholder="e.g. TX-9823 or email" 
            placeholderTextColor={theme.icon}
            autoCapitalize="none"
          />

          <Text style={[styles.label, { color: theme.text }]}>Password</Text>
          <TextInput 
            style={[styles.input, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]} 
            placeholder="••••••••" 
            placeholderTextColor={theme.icon}
            secureTextEntry
          />

          <TouchableOpacity 
            style={[styles.button, { backgroundColor: theme.tint }]} 
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>ENTER PORTAL</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.footer}>
          <Text style={[styles.footerText, { color: theme.icon }]}>Don't have an ID? </Text>
          <Text style={[styles.footerTextBold, { color: theme.accent }]}>Register Here</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  content: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logo: {
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 4,
    textShadowColor: 'rgba(0, 240, 255, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  logoYear: {
    fontSize: 32,
    fontWeight: '800',
    marginTop: -10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    textTransform: 'uppercase',
    letterSpacing: 3,
  },
  card: {
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 35,
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footerTextBold: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});
