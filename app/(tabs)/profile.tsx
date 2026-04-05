import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, Platform, Image } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ProfileScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const theme = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Digital Pass</Text>
          <Text style={[styles.subtitle, { color: theme.tint }]}>Your Festival Identity</Text>
        </View>

        <View style={styles.passContainer}>
          <View style={[styles.passCard, { backgroundColor: theme.tint }]}>
            <View style={[styles.passTop, { backgroundColor: theme.card }]}>
              <View style={styles.passHeader}>
                <Text style={[styles.festName, { color: theme.text }]}>MANGALAM 2026</Text>
                <Text style={[styles.passType, { color: theme.accent }]}>VIP ENTRY</Text>
              </View>
              
              <View style={styles.userInfo}>
                <View style={[styles.avatarPlaceholder, { backgroundColor: theme.background }]}>
                  <Text style={{ fontSize: 40 }}>👤</Text>
                </View>
                <View style={styles.userDetails}>
                  <Text style={[styles.userName, { color: theme.text }]}>Himanshu</Text>
                  <Text style={[styles.userCollege, { color: theme.icon }]}>Participant</Text>
                  <Text style={[styles.userId, { color: theme.icon }]}>TX-9823</Text>
                </View>
              </View>
            </View>
            
            <View style={[styles.passBottom, { backgroundColor: theme.card }]}>
              {/* Mock QR Code */}
              <View style={[styles.qrCode, { borderColor: theme.tint, backgroundColor: '#FFF' }]}>
                 {/* Imagine a complex QR code image here */}
                 <View style={styles.qrInner} />
              </View>
              <Text style={[styles.scanText, { color: theme.icon }]}>Scan at entrance</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 40 : 0,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
    textTransform: 'uppercase',
  },
  passContainer: {
    alignItems: 'center',
  },
  passCard: {
    width: '100%',
    maxWidth: 340,
    borderRadius: 24,
    padding: 3, // Border thickness
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  passTop: {
    borderTopLeftRadius: 21,
    borderTopRightRadius: 21,
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#2A2C3D',
    borderStyle: 'dashed',
  },
  passHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  festName: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  passType: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userCollege: {
    fontSize: 14,
    marginBottom: 2,
  },
  userId: {
    fontSize: 12,
    fontWeight: '600',
  },
  passBottom: {
    borderBottomLeftRadius: 21,
    borderBottomRightRadius: 21,
    padding: 30,
    alignItems: 'center',
  },
  qrCode: {
    width: 150,
    height: 150,
    borderWidth: 4,
    borderRadius: 16,
    padding: 10,
  },
  qrInner: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#000',
    borderStyle: 'dashed',
  },
  scanText: {
    marginTop: 15,
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
