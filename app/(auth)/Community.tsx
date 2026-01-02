import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// ==================== CONSTANTS ====================

const COLORS = {
  primary: '#1a2c5b',
  secondary: '#4fb3b4',
  accent: '#6bcf9b',
  accentPurple: '#b8a4f5',
  white: '#FFFFFF',
  background: '#f8f9ff',
  backgroundAlt: '#f0f9f9',
  textPrimary: '#1a2c5b',
  textSecondary: '#5a6b8c',
  textLight: '#8a9bb8',
  cardBorder: 'rgba(79, 179, 180, 0.12)',
  shadow: 'rgba(26, 44, 91, 0.08)',
};

const FONTS = {
  titleLarge: 28,
  titleMedium: 22,
  titleSmall: 18,
  textLarge: 16,
  textMedium: 14,
  textSmall: 12,
  textTiny: 10,
  weightBold: '700' as const,
  weightSemiBold: '600' as const,
  weightMedium: '500' as const,
  weightRegular: '400' as const,
};

// ==================== DUMMY DATA ====================

const TRENDING_TOPICS = [
  { id: '1', label: 'Morning Routine', count: '2.4k' },
  { id: '2', label: 'Sleep Tips', count: '1.8k' },
  { id: '3', label: 'Meditation', count: '3.2k' },
  { id: '4', label: 'Anxiety Support', count: '1.5k' },
  { id: '5', label: 'Mindfulness', count: '2.1k' },
];

const CATEGORIES = [
  { id: 'all', label: 'All', icon: 'grid-outline' },
  { id: 'wellness', label: 'Wellness', icon: 'heart-outline' },
  { id: 'support', label: 'Support', icon: 'people-outline' },
  { id: 'tips', label: 'Tips', icon: 'bulb-outline' },
  { id: 'stories', label: 'Stories', icon: 'book-outline' },
];

const COMMUNITY_POSTS = [
  {
    id: '1',
    author: {
      name: 'Emily Chen',
      avatar: '👩🏻',
      verified: true,
      role: 'Wellness Coach',
    },
    timestamp: '2h ago',
    category: 'Tips',
    title: '5 Morning Habits That Changed My Life',
    content: "Starting my day with intention has been transformative. Here's what works for me: 1) Wake up at the same time daily, 2) Hydrate immediately, 3) 10 min meditation...",
    image: null,
    likes: 234,
    comments: 45,
    saves: 89,
    isLiked: false,
    isSaved: false,
    tags: ['Morning Routine', 'Habits', 'Self-Care'],
  },
  {
    id: '2',
    author: {
      name: 'Marcus Johnson',
      avatar: '👨🏾',
      verified: false,
      role: 'Community Member',
    },
    timestamp: '4h ago',
    category: 'Support',
    title: 'Dealing with workplace anxiety - you\'re not alone',
    content: "I've been struggling with anxiety at work and finally decided to talk about it. The support from this community has been incredible. Remember, it's okay to not be okay...",
    image: null,
    likes: 412,
    comments: 127,
    saves: 156,
    isLiked: true,
    isSaved: true,
    tags: ['Anxiety', 'Support', 'Work-Life'],
  },
  {
    id: '3',
    author: {
      name: 'Dr. Sarah Williams',
      avatar: '👩🏼‍⚕️',
      verified: true,
      role: 'Mental Health Professional',
    },
    timestamp: '6h ago',
    category: 'Wellness',
    title: 'The Science Behind Better Sleep',
    content: "Quality sleep is crucial for mental wellness. Here are evidence-based tips: maintain a consistent sleep schedule, create a relaxing bedtime routine, limit screen time...",
    image: null,
    likes: 567,
    comments: 89,
    saves: 234,
    isLiked: false,
    isSaved: false,
    tags: ['Sleep', 'Science', 'Health'],
  },
  {
    id: '4',
    author: {
      name: 'Alex Rivera',
      avatar: '🧑🏽',
      verified: false,
      role: 'Community Member',
    },
    timestamp: '8h ago',
    category: 'Stories',
    title: 'My 30-day meditation journey',
    content: "I committed to meditating every day for 30 days. The results were unexpected. My stress levels dropped, focus improved, and I feel more present in my daily life...",
    image: null,
    likes: 189,
    comments: 34,
    saves: 67,
    isLiked: false,
    isSaved: true,
    tags: ['Meditation', 'Journey', 'Mindfulness'],
  },
  {
    id: '5',
    author: {
      name: 'Jennifer Lee',
      avatar: '👩🏻‍💼',
      verified: true,
      role: 'Therapist',
    },
    timestamp: '12h ago',
    category: 'Tips',
    title: 'Quick breathing exercises for anxiety',
    content: "When anxiety strikes, these 3 breathing techniques can help: 4-7-8 breathing, box breathing, and diaphragmatic breathing. Practice them regularly for best results...",
    image: null,
    likes: 345,
    comments: 56,
    saves: 201,
    isLiked: true,
    isSaved: false,
    tags: ['Breathing', 'Anxiety', 'Techniques'],
  },
];

// ==================== MAIN COMPONENT ====================

export default function CommunityScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState(COMMUNITY_POSTS);

  // Filter posts based on search query
  const filteredPosts = posts.filter((post) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.author.name.toLowerCase().includes(query) ||
      post.tags.some(tag => tag.toLowerCase().includes(query)) ||
      post.category.toLowerCase().includes(query)
    );
  });

  // ==================== HANDLERS ====================

  const handleLike = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleSave = (postId: string) => {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isSaved: !post.isSaved,
              saves: post.isSaved ? post.saves - 1 : post.saves + 1,
            }
          : post
      )
    );
  };

  const handleComment = (postId: string) => {
    console.log('Open comments for post:', postId);
  };

  const handleShare = (postId: string) => {
    console.log('Share post:', postId);
  };

  // ==================== RENDER METHODS ====================

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Community</Text>
      <View style={styles.headerRight}>
        <Pressable style={styles.headerButton}>
          <Ionicons name="funnel-outline" size={20} color={COLORS.primary} />
        </Pressable>
        <Pressable style={styles.headerButton}>
          <Ionicons name="notifications-outline" size={20} color={COLORS.primary} />
          <View style={styles.notificationDot} />
        </Pressable>
      </View>
    </View>
  );

  const renderSearchBar = () => (
    <View style={styles.searchSection}>
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color={COLORS.textLight} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search posts, topics, or people..."
          placeholderTextColor={COLORS.textLight}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
          </Pressable>
        )}
      </View>
    </View>
  );

  const renderTrendingTopics = () => (
    <View style={styles.trendingSection}>
      <View style={styles.trendingHeader}>
        <Ionicons name="flame" size={18} color={COLORS.secondary} />
        <Text style={styles.trendingTitle}>Trending Now</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.trendingScroll}
      >
        {TRENDING_TOPICS.map((topic) => (
          <Pressable key={topic.id} style={styles.trendingChip}>
            <Text style={styles.trendingLabel}>#{topic.label}</Text>
            <Text style={styles.trendingCount}>{topic.count}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderCategories = () => (
    <View style={styles.categoriesSection}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScroll}
      >
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <Pressable
              key={category.id}
              style={[
                styles.categoryChip,
                isSelected && styles.categoryChipSelected,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon as any}
                size={18}
                color={isSelected ? COLORS.white : COLORS.textSecondary}
              />
              <Text
                style={[
                  styles.categoryLabel,
                  isSelected && styles.categoryLabelSelected,
                ]}
              >
                {category.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  const renderGuidelinesBanner = () => (
    <View style={styles.guidelinesSection}>
      <LinearGradient
        colors={['rgba(107, 207, 155, 0.1)', 'rgba(79, 179, 180, 0.05)']}
        style={styles.guidelinesBanner}
      >
        <View style={styles.guidelinesIcon}>
          <Ionicons name="shield-checkmark" size={22} color={COLORS.accent} />
        </View>
        <View style={styles.guidelinesContent}>
          <Text style={styles.guidelinesTitle}>Community Guidelines</Text>
          <Text style={styles.guidelinesText}>
            Be kind, respectful, and supportive. This is a safe space for everyone.
          </Text>
        </View>
        <Pressable style={styles.guidelinesButton}>
          <Text style={styles.guidelinesButtonText}>Learn More</Text>
        </Pressable>
      </LinearGradient>
    </View>
  );

  const renderPostCard = (post: typeof COMMUNITY_POSTS[0]) => (
    <View key={post.id} style={styles.postCard}>
      {/* Author Header */}
      <View style={styles.postHeader}>
        <View style={styles.authorInfo}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>{post.author.avatar}</Text>
            {post.author.verified && (
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.accent} />
              </View>
            )}
          </View>
          <View style={styles.authorDetails}>
            <View style={styles.authorNameRow}>
              <Text style={styles.authorName}>{post.author.name}</Text>
              {post.author.verified && (
                <Ionicons name="checkmark-circle" size={14} color={COLORS.accent} />
              )}
            </View>
            <View style={styles.authorMeta}>
              <Text style={styles.authorRole}>{post.author.role}</Text>
              <View style={styles.metaDot} />
              <Text style={styles.timestamp}>{post.timestamp}</Text>
            </View>
          </View>
        </View>
        <Pressable style={styles.moreButton}>
          <Ionicons name="ellipsis-horizontal" size={20} color={COLORS.textLight} />
        </Pressable>
      </View>

      {/* Category Badge */}
      <View style={styles.categoryBadge}>
        <Text style={styles.categoryBadgeText}>{post.category}</Text>
      </View>

      {/* Post Content */}
      <View style={styles.postContent}>
        <Text style={styles.postTitle}>{post.title}</Text>
        <Text style={styles.postText} numberOfLines={3}>
          {post.content}
        </Text>
        <Pressable>
          <Text style={styles.readMore}>Read more</Text>
        </Pressable>
      </View>

      {/* Tags */}
      <View style={styles.tagsContainer}>
        {post.tags.map((tag, index) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>#{tag}</Text>
          </View>
        ))}
      </View>

      {/* Engagement Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Ionicons name="heart" size={14} color={COLORS.accent} />
          <Text style={styles.statText}>{post.likes}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="chatbubble" size={14} color={COLORS.secondary} />
          <Text style={styles.statText}>{post.comments}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="bookmark" size={14} color={COLORS.accentPurple} />
          <Text style={styles.statText}>{post.saves}</Text>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionsContainer}>
        <Pressable
          style={styles.actionButton}
          onPress={() => handleLike(post.id)}
        >
          <Ionicons
            name={post.isLiked ? 'heart' : 'heart-outline'}
            size={22}
            color={post.isLiked ? COLORS.accent : COLORS.textSecondary}
          />
          <Text
            style={[
              styles.actionText,
              post.isLiked && styles.actionTextActive,
            ]}
          >
            Like
          </Text>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => handleComment(post.id)}
        >
          <Ionicons
            name="chatbubble-outline"
            size={22}
            color={COLORS.textSecondary}
          />
          <Text style={styles.actionText}>Comment</Text>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => handleSave(post.id)}
        >
          <Ionicons
            name={post.isSaved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={post.isSaved ? COLORS.accentPurple : COLORS.textSecondary}
          />
          <Text
            style={[
              styles.actionText,
              post.isSaved && styles.actionTextActivePurple,
            ]}
          >
            Save
          </Text>
        </Pressable>

        <Pressable
          style={styles.actionButton}
          onPress={() => handleShare(post.id)}
        >
          <Ionicons
            name="share-outline"
            size={22}
            color={COLORS.textSecondary}
          />
          <Text style={styles.actionText}>Share</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderFAB = () => (
    <Pressable style={styles.fab} onPress={() => router.push('/(auth)/(community)/CreatePost')}>
      <LinearGradient
        colors={[COLORS.accent, COLORS.secondary]}
        style={styles.fabGradient}
      >
        <Ionicons name="add" size={28} color={COLORS.white} />
      </LinearGradient>
    </Pressable>
  );

  // ==================== MAIN RENDER ====================

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      {renderHeader()}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderSearchBar()}
        {renderTrendingTopics()}
        {renderCategories()}
        {renderGuidelinesBanner()}

        {/* Posts Feed */}
        <View style={styles.feedSection}>
          {filteredPosts.map((post) => renderPostCard(post))}
        </View>

        {/* Bottom Spacing for Android Navigation */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Floating Action Button */}
      {renderFAB()}
    </SafeAreaView>
  );
}

// ==================== STYLES ====================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Platform.OS === 'android' ? 80 : 24,
  },

  // ========== HEADER ==========
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  headerTitle: {
    fontSize: FONTS.titleMedium,
    fontWeight: FONTS.weightBold,
    color: COLORS.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff6b6b',
  },

  // ========== SEARCH BAR ==========
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: FONTS.textMedium,
    color: COLORS.textPrimary,
  },

  // ========== TRENDING TOPICS ==========
  trendingSection: {
    paddingVertical: 8,
  },
  trendingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
    gap: 6,
  },
  trendingTitle: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
  },
  trendingScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 6,
  },
  trendingLabel: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.secondary,
  },
  trendingCount: {
    fontSize: FONTS.textTiny,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textLight,
  },

  // ========== CATEGORIES ==========
  categoriesSection: {
    paddingVertical: 16,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    gap: 6,
  },
  categoryChipSelected: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  categoryLabel: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textSecondary,
  },
  categoryLabelSelected: {
    color: COLORS.white,
  },

  // ========== GUIDELINES BANNER ==========
  guidelinesSection: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  guidelinesBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(107, 207, 155, 0.2)',
  },
  guidelinesIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(107, 207, 155, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  guidelinesContent: {
    flex: 1,
  },
  guidelinesTitle: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  guidelinesText: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  guidelinesButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(107, 207, 155, 0.15)',
    borderRadius: 12,
  },
  guidelinesButtonText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.accent,
  },

  // ========== FEED SECTION ==========
  feedSection: {
    paddingTop: 16,
  },

  // ========== POST CARD ==========
  postCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 3,
  },

  // Post Header
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(79, 179, 180, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    position: 'relative',
  },
  avatarEmoji: {
    fontSize: 24,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: COLORS.white,
    borderRadius: 10,
  },
  authorDetails: {
    flex: 1,
  },
  authorNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  authorName: {
    fontSize: FONTS.textLarge,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
  },
  authorMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  authorRole: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: COLORS.textLight,
  },
  timestamp: {
    fontSize: FONTS.textSmall,
    color: COLORS.textLight,
  },
  moreButton: {
    padding: 4,
  },

  // Category Badge
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(79, 179, 180, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  categoryBadgeText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.secondary,
  },

  // Post Content
  postContent: {
    marginBottom: 16,
  },
  postTitle: {
    fontSize: FONTS.textLarge,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 8,
    lineHeight: 24,
  },
  postText: {
    fontSize: FONTS.textMedium,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 8,
  },
  readMore: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightMedium,
    color: COLORS.secondary,
  },

  // Tags
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: 'rgba(107, 207, 155, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  tagText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.accent,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textSecondary,
  },

  // Actions
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  actionText: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textSecondary,
  },
  actionTextActive: {
    color: COLORS.accent,
  },
  actionTextActivePurple: {
    color: COLORS.accentPurple,
  },

  // ========== FLOATING ACTION BUTTON ==========
  fab: {
    position: 'absolute',
    bottom: Platform.OS === 'android' ? 80 : 24,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  fabGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ========== BOTTOM SPACING ==========
  bottomSpacing: {
    height: Platform.OS === 'android' ? 40 : 20,
  },
});