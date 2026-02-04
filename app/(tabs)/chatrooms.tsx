import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Users, ArrowRight } from 'lucide-react-native';

const DEMO_CHATROOMS = [
  {
    id: '1',
    name: 'Young & Fun',
    ageRange: '18-25',
    description: 'Connect with fellow young adults looking for exciting connections',
    members: 127,
    active: true,
  },
  {
    id: '2',
    name: 'Prime Time',
    ageRange: '26-35',
    description: 'Mature conversations and meaningful connections',
    members: 89,
    active: true,
  },
  {
    id: '3',
    name: 'Seasoned & Spicy',
    ageRange: '36-50',
    description: 'Experience meets excitement',
    members: 64,
    active: true,
  },
  {
    id: '4',
    name: 'Golden Years',
    ageRange: '51+',
    description: 'Age is just a number—find your spark!',
    members: 42,
    active: true,
  },
];

export default function ChatroomsScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chatrooms</Text>
        <Text style={styles.headerSubtitle}>Age-based communities</Text>
      </View>

      <ScrollView style={styles.chatroomsList} contentContainerStyle={styles.chatroomsContent}>
        {DEMO_CHATROOMS.map((room) => (
          <TouchableOpacity key={room.id} style={styles.chatroomCard}>
            <View style={styles.chatroomIcon}>
              <Users size={28} color="#FF4444" />
            </View>
            <View style={styles.chatroomInfo}>
              <View style={styles.chatroomHeader}>
                <Text style={styles.chatroomName}>{room.name}</Text>
                <View style={styles.ageRangeBadge}>
                  <Text style={styles.ageRangeText}>{room.ageRange}</Text>
                </View>
              </View>
              <Text style={styles.chatroomDescription}>{room.description}</Text>
              <View style={styles.chatroomStats}>
                <Text style={styles.membersCount}>{room.members} members</Text>
                {room.active && <View style={styles.activeDot} />}
                {room.active && <Text style={styles.activeText}>Active now</Text>}
              </View>
            </View>
            <ArrowRight size={20} color="#666" />
          </TouchableOpacity>
        ))}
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
  chatroomsList: {
    flex: 1,
  },
  chatroomsContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  chatroomCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 12,
  },
  chatroomIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatroomInfo: {
    flex: 1,
  },
  chatroomHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  chatroomName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFF',
  },
  ageRangeBadge: {
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ageRangeText: {
    color: '#999',
    fontSize: 11,
    fontWeight: '600',
  },
  chatroomDescription: {
    fontSize: 14,
    color: '#999',
    lineHeight: 18,
    marginBottom: 8,
  },
  chatroomStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  membersCount: {
    fontSize: 12,
    color: '#666',
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4ADE80',
  },
  activeText: {
    fontSize: 12,
    color: '#4ADE80',
  },
});
