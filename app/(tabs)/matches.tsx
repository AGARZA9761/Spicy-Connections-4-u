import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { MessageCircle } from 'lucide-react-native';

const DEMO_MATCHES = [
  {
    id: '1',
    name: 'Sarah',
    age: 28,
    flavor: 'Zesty',
    photoUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    lastMessage: 'That sounds amazing!',
    timestamp: '2h ago',
  },
  {
    id: '2',
    name: 'Mike',
    age: 32,
    flavor: 'Savory',
    photoUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
    lastMessage: 'Want to grab coffee sometime?',
    timestamp: '5h ago',
  },
];

export default function MatchesScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Matches</Text>
        <Text style={styles.headerSubtitle}>{DEMO_MATCHES.length} connections</Text>
      </View>

      <ScrollView style={styles.matchesList} contentContainerStyle={styles.matchesContent}>
        {DEMO_MATCHES.map((match) => (
          <TouchableOpacity key={match.id} style={styles.matchCard}>
            <Image source={{ uri: match.photoUrl }} style={styles.avatar} />
            <View style={styles.matchInfo}>
              <View style={styles.matchHeader}>
                <Text style={styles.matchName}>{match.name}, {match.age}</Text>
                <Text style={styles.timestamp}>{match.timestamp}</Text>
              </View>
              <View style={styles.flavorRow}>
                <View style={styles.flavorBadge}>
                  <Text style={styles.flavorText}>{match.flavor}</Text>
                </View>
              </View>
              <Text style={styles.lastMessage}>{match.lastMessage}</Text>
            </View>
            <MessageCircle size={24} color="#FF4444" />
          </TouchableOpacity>
        ))}

        {DEMO_MATCHES.length === 0 && (
          <View style={styles.emptyState}>
            <MessageCircle size={64} color="#333" />
            <Text style={styles.emptyTitle}>No matches yet</Text>
            <Text style={styles.emptyText}>
              Start swiping to find your perfect connection!
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  matchesList: {
    flex: 1,
  },
  matchesContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  matchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  matchInfo: {
    flex: 1,
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  matchName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  timestamp: {
    fontSize: 12,
    color: '#666',
  },
  flavorRow: {
    marginBottom: 6,
  },
  flavorBadge: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  flavorText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  lastMessage: {
    fontSize: 14,
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFF',
    marginTop: 24,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
