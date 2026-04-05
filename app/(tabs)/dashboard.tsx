import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const SCHEDULED_EVENTS = [
  { id: '1', title: 'Cyber Security Hackathon', type: 'Technical', time: '10:00 AM', location: 'Lab 3' },
  { id: '2', title: 'Battle of Bands', type: 'Cultural', time: '02:00 PM', location: 'Main Stage' },
  { id: '3', title: 'Robo Wars', type: 'Technical', time: '04:30 PM', location: 'Ground B' },
  { id: '4', title: 'Comedy Night', type: 'Entertainment', time: '08:00 PM', location: 'Auditorium' },
];

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const theme = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>MANGALAM 2026</Text>
          <Text style={[styles.subtitle, { color: theme.tint }]}>Dashboard & Schedule</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Today's Events</Text>
          {SCHEDULED_EVENTS.map((event) => (
            <View key={event.id} style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <View style={styles.cardHeader}>
                <Text style={[styles.eventTitle, { color: theme.text }]}>{event.title}</Text>
                <View style={[styles.badge, { backgroundColor: theme.accent + '20' }]}>
                  <Text style={[styles.badgeText, { color: theme.accent }]}>{event.type}</Text>
                </View>
              </View>
              <View style={styles.cardFooter}>
                <Text style={[styles.timeText, { color: theme.icon }]}>🕒 {event.time}</Text>
                <Text style={[styles.locationText, { color: theme.icon }]}>📍 {event.location}</Text>
              </View>
            </View>
          ))}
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
    marginBottom: 30,
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    padding: 18,
    borderRadius: 16,
    marginBottom: 15,
    borderWidth: 1,
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginLeft: 10,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  locationText: {
    fontSize: 14,
    fontWeight: '500',
  },
});
