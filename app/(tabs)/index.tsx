import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import { Heart, X, MessageCircle, Sparkles } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 48;

const DEMO_PROFILES = [
  {
    id: '1',
    name: 'Sarah',
    age: 28,
    bio: 'Adventure seeker | Coffee enthusiast | Dog lover',
    flavor: 'Zesty',
    photoUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
  },
  {
    id: '2',
    name: 'Mike',
    age: 32,
    bio: 'Foodie | Traveler | Always up for a good conversation',
    flavor: 'Savory',
    photoUrl: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
  },
  {
    id: '3',
    name: 'Emma',
    age: 26,
    bio: 'Artist | Music lover | Looking for genuine connections',
    flavor: 'Sweet',
    photoUrl: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg',
  },
];

export default function DiscoverScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWingbot, setShowWingbot] = useState(false);

  const currentProfile = DEMO_PROFILES[currentIndex];

  const handleLike = () => {
    if (currentIndex < DEMO_PROFILES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePass = () => {
    if (currentIndex < DEMO_PROFILES.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  if (!currentProfile) {
    return (
      <View style={styles.container}>
        <View style={styles.emptyState}>
          <Heart size={64} color="#FF4444" />
          <Text style={styles.emptyTitle}>No more profiles</Text>
          <Text style={styles.emptyText}>Check back later for new connections!</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
        <TouchableOpacity
          style={styles.wingbotButton}
          onPress={() => setShowWingbot(!showWingbot)}
        >
          <Sparkles size={24} color="#FF4444" />
        </TouchableOpacity>
      </View>

      {showWingbot && (
        <View style={styles.wingbotCard}>
          <Sparkles size={20} color="#FF4444" />
          <Text style={styles.wingbotText}>
            This person loves adventure! Ask them about their favorite travel destination.
          </Text>
        </View>
      )}

      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Image source={{ uri: currentProfile.photoUrl }} style={styles.image} />
          <View style={styles.cardInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{currentProfile.name}, {currentProfile.age}</Text>
              <View style={styles.flavorBadge}>
                <Text style={styles.flavorText}>{currentProfile.flavor}</Text>
              </View>
            </View>
            <Text style={styles.bio}>{currentProfile.bio}</Text>
          </View>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={[styles.actionButton, styles.passButton]} onPress={handlePass}>
          <X size={32} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.likeButton]} onPress={handleLike}>
          <Heart size={32} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, styles.messageButton]}>
          <MessageCircle size={28} color="#FFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.descriptionBox}>
        <Text style={styles.descriptionTitle}>About Spicy Connections</Text>
        <Text style={styles.descriptionText}>
          Spicy Connections is a bold, inclusive dating experience that blends personality quizzes, age-based chatrooms, and a playful AI wingbot. Discover your flavor, match with like-minded souls, and spark meaningful conversations—all in a secure, stylish space that celebrates every kind of connection.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
  },
  wingbotButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wingbotCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#1A1A1A',
    marginHorizontal: 24,
    marginBottom: 16,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FF4444',
  },
  wingbotText: {
    flex: 1,
    color: '#CCC',
    fontSize: 14,
    lineHeight: 20,
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.3,
    borderRadius: 24,
    backgroundColor: '#1A1A1A',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '70%',
  },
  cardInfo: {
    padding: 20,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFF',
  },
  flavorBadge: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  flavorText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
  },
  bio: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  actionButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  passButton: {
    backgroundColor: '#333',
  },
  likeButton: {
    backgroundColor: '#FF4444',
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  messageButton: {
    backgroundColor: '#4A90E2',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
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
  descriptionBox: {
    backgroundColor: '#1A1A1A',
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF4444',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: '#999',
    lineHeight: 20,
  },
});
