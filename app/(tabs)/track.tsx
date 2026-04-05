import React from 'react';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const ITERINARY = [
  { id: '1', time: '09:00 AM', action: 'Checked-in', status: 'completed' },
  { id: '2', time: '10:00 AM', action: 'Participating in Hackathon', status: 'current' },
  { id: '3', time: '01:00 PM', action: 'Lunch Break', status: 'upcoming' },
  { id: '4', time: '02:00 PM', action: 'Registered: Battle of Bands', status: 'upcoming' },
];

export default function TrackScreen() {
  const colorScheme = useColorScheme() ?? 'dark';
  const theme = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Your Track</Text>
          <Text style={[styles.subtitle, { color: theme.tint }]}>Status & Itinerary</Text>
        </View>

        <View style={styles.timeline}>
          {ITERINARY.map((item, index) => {
            const isCompleted = item.status === 'completed';
            const isCurrent = item.status === 'current';
            const iconColor = isCompleted ? theme.tint : isCurrent ? theme.accent : theme.border;
            
            return (
              <View key={item.id} style={styles.timelineItem}>
                {/* Timeline Line */}
                {index !== ITERINARY.length - 1 && (
                  <View style={[styles.timelineLine, { backgroundColor: theme.border }]} />
                )}
                
                {/* Timeline Node */}
                <View style={[styles.timelineNode, { borderColor: iconColor, backgroundColor: isCurrent ? theme.accent + '30' : theme.background }]}>
                  <View style={[styles.innerNode, { backgroundColor: iconColor }]} />
                </View>

                {/* Content */}
                <View style={[styles.card, { backgroundColor: theme.card, borderColor: isCurrent ? theme.accent : theme.border }]}>
                  <Text style={[styles.timeText, { color: theme.tint }]}>{item.time}</Text>
                  <Text style={[styles.actionText, { color: theme.text }]}>{item.action}</Text>
                  <Text style={[styles.statusText, { color: iconColor }]}>{item.status.toUpperCase()}</Text>
                </View>
              </View>
            );
          })}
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
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 5,
    textTransform: 'uppercase',
  },
  timeline: {
    marginLeft: 10,
    marginTop: 10,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 30,
    position: 'relative',
  },
  timelineLine: {
    position: 'absolute',
    left: 11,
    top: 24,
    bottom: -30,
    width: 2,
    zIndex: -1,
  },
  timelineNode: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginRight: 15,
  },
  innerNode: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  card: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  timeText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  actionText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
