import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const WINS = [
  { id: '1', year: '2025', event: 'Webots AI Challenge', position: '1st Place', points: '+500' },
  { id: '2', year: '2025', event: 'Tech Quiz', position: 'Runner Up', points: '+200' },
  { id: '3', year: '2024', event: 'Code In The Dark', position: '1st Place', points: '+500' },
];

export default function HistoryScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const theme = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Hall of Fame</Text>
          <Text style={[styles.subtitle, { color: theme.tint }]}>Your Winning History</Text>
        </View>

        <View style={[styles.statsContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: theme.tint }]}>1200</Text>
            <Text style={[styles.statLabel, { color: theme.icon }]}>Total Points</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <View style={styles.statBox}>
            <Text style={[styles.statValue, { color: theme.accent }]}>3</Text>
            <Text style={[styles.statLabel, { color: theme.icon }]}>Awards</Text>
          </View>
        </View>

        <View style={styles.list}>
          {WINS.map((win) => (
            <View key={win.id} style={[styles.winCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <View style={styles.winCardLeft}>
                <View style={[styles.yearBadge, { backgroundColor: theme.tint + '20' }]}>
                  <Text style={[styles.yearText, { color: theme.tint }]}>{win.year}</Text>
                </View>
                <View>
                  <Text style={[styles.eventName, { color: theme.text }]}>{win.event}</Text>
                  <Text style={[styles.position, { color: theme.accent }]}>🏆 {win.position}</Text>
                </View>
              </View>
              <Text style={[styles.pointsText, { color: theme.tint }]}>{win.points}</Text>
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
    alignItems: 'center',
    marginBottom: 30,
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
  statsContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: '100%',
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 5,
    textTransform: 'uppercase',
  },
  list: {
    gap: 15,
  },
  winCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  winCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  yearBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  yearText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  eventName: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  position: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  pointsText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
