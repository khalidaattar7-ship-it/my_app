import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// ==================== CONSTANTS ====================

const COLORS = {
  primary: '#1a2c5b',
  secondary: '#4fb3b4',
  accent: '#6bcf9b',
  accentPurple: '#b8a4f5',
  white: '#FFFFFF',
  background: '#f8f9ff',
  textPrimary: '#1a2c5b',
  textSecondary: '#5a6b8c',
  textLight: '#8a9bb8',
  cardBorder: 'rgba(79, 179, 180, 0.15)',
};

const FONTS = {
  titleMedium: 20,
  titleSmall: 18,
  textLarge: 16,
  textMedium: 14,
  textSmall: 12,
  weightBold: '700' as const,
  weightSemiBold: '600' as const,
  weightMedium: '500' as const,
  weightRegular: '400' as const,
};

// ==================== DUMMY DATA ====================

const CATEGORIES = [
  { id: '1', name: 'Sleep', icon: 'moon', color: '#b8a4f5' },
  { id: '2', name: 'Stress Relief', icon: 'leaf', color: '#6bcf9b' },
  { id: '3', name: 'Meditation', icon: 'flower', color: '#4fb3b4' },
  { id: '4', name: 'Exercise', icon: 'fitness', color: '#6bcf9b' },
  { id: '5', name: 'Nutrition', icon: 'restaurant', color: '#b8a4f5' },
  { id: '6', name: 'Mental Health', icon: 'heart', color: '#4fb3b4' },
];

const POST_TYPES = [
  { id: 'story', name: 'Share Story', icon: 'book', description: 'Share your wellness journey' },
  { id: 'question', name: 'Ask Question', icon: 'help-circle', description: 'Get advice from community' },
  { id: 'tip', name: 'Share Tip', icon: 'bulb', description: 'Share helpful insights' },
  { id: 'milestone', name: 'Celebrate', icon: 'trophy', description: 'Share your achievements' },
];

const USER_INFO = {
  name: 'Sarah Johnson',
  avatar: 'https://i.pravatar.cc/150?img=5',
  username: '@sarahj',
};

// ==================== MAIN COMPONENT ====================

export default function CreatePostScreen({ onBack, onPublish }: { 
  onBack?: () => void;
  onPublish?: (post: any) => void;
}) {
  const insets = useSafeAreaInsets();

  // ==================== STATE ====================
  const [postContent, setPostContent] = useState('');
  const [selectedType, setSelectedType] = useState<string>('story');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [enableComments, setEnableComments] = useState(true);
  const [attachedImages, setAttachedImages] = useState<string[]>([]);
  const charCount = postContent.length;
  const maxChars = 2000;

  // ==================== HANDLERS ====================
  const handleCategoryToggle = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleAddImage = () => {
    // Simulate adding an image
    console.log('Add image');
  };

  const handlePublish = () => {
    const post = {
      content: postContent,
      type: selectedType,
      categories: selectedCategories,
      isAnonymous,
      enableComments,
      images: attachedImages,
    };
    console.log('Publishing post:', post);
    if (onPublish) {
      onPublish(post);
    }
  };

  const canPublish = postContent.trim().length > 0 && selectedCategories.length > 0;

  // ==================== RENDER METHODS ====================

  const renderHeader = () => (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top + 12,
        },
      ]}
    >
      <View style={styles.headerContent}>
        <Pressable
          style={styles.closeButton}
          onPress={() => router.back()}
          android_ripple={{ color: COLORS.cardBorder, borderless: true, radius: 20 }}
        >
          <Ionicons name="close" size={24} color={COLORS.textPrimary} />
        </Pressable>

        <Text style={styles.headerTitle}>Create Post</Text>

        <Pressable
          style={styles.draftButton}
          android_ripple={{ color: COLORS.cardBorder, borderless: true, radius: 20 }}
        >
          <Ionicons name="bookmark-outline" size={24} color={COLORS.textSecondary} />
        </Pressable>
      </View>
    </View>
  );

  const renderUserInfo = () => (
    <View style={styles.userSection}>
      <View style={styles.userInfoContainer}>
        <Image source={{ uri: USER_INFO.avatar }} style={styles.userAvatar} />
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{isAnonymous ? 'Anonymous' : USER_INFO.name}</Text>
          <Text style={styles.userUsername}>
            {isAnonymous ? 'Posting anonymously' : USER_INFO.username}
          </Text>
        </View>
      </View>

      {/* Anonymous Toggle */}
      <Pressable
        style={styles.anonymousToggle}
        onPress={() => setIsAnonymous(!isAnonymous)}
        android_ripple={{ color: COLORS.cardBorder }}
      >
        <Ionicons
          name={isAnonymous ? 'eye-off' : 'eye'}
          size={18}
          color={COLORS.textSecondary}
        />
        <Text style={styles.anonymousText}>
          {isAnonymous ? 'Anonymous' : 'Public'}
        </Text>
      </Pressable>
    </View>
  );

  const renderPostTypes = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Post Type</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.postTypesScroll}
      >
        {POST_TYPES.map((type) => (
          <Pressable
            key={type.id}
            style={[
              styles.postTypeCard,
              selectedType === type.id && styles.postTypeCardSelected,
            ]}
            onPress={() => setSelectedType(type.id)}
            android_ripple={{ color: COLORS.cardBorder }}
          >
            <View
              style={[
                styles.postTypeIcon,
                selectedType === type.id && styles.postTypeIconSelected,
              ]}
            >
              <Ionicons
                name={type.icon as any}
                size={20}
                color={selectedType === type.id ? COLORS.white : COLORS.secondary}
              />
            </View>
            <Text
              style={[
                styles.postTypeName,
                selectedType === type.id && styles.postTypeNameSelected,
              ]}
            >
              {type.name}
            </Text>
            <Text style={styles.postTypeDescription}>{type.description}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderContentInput = () => (
    <View style={styles.section}>
      <View style={styles.contentCard}>
        <TextInput
          style={styles.contentInput}
          placeholder="Share your thoughts, experiences, or questions with the community..."
          placeholderTextColor={COLORS.textLight}
          value={postContent}
          onChangeText={setPostContent}
          multiline
          maxLength={maxChars}
          textAlignVertical="top"
        />

        {/* Character Count */}
        <View style={styles.charCountContainer}>
          <Text
            style={[
              styles.charCount,
              charCount > maxChars * 0.9 && styles.charCountWarning,
            ]}
          >
            {charCount}/{maxChars}
          </Text>
        </View>
      </View>
    </View>
  );

  const renderMediaAttachment = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Add Media (Optional)</Text>
      <View style={styles.mediaContainer}>
        <Pressable
          style={styles.addMediaButton}
          onPress={handleAddImage}
          android_ripple={{ color: COLORS.cardBorder }}
        >
          <View style={styles.addMediaIcon}>
            <Ionicons name="image-outline" size={28} color={COLORS.secondary} />
          </View>
          <Text style={styles.addMediaText}>Add Photo</Text>
          <Text style={styles.addMediaSubtext}>Up to 4 images</Text>
        </Pressable>

        <Pressable
          style={styles.addMediaButton}
          android_ripple={{ color: COLORS.cardBorder }}
        >
          <View style={styles.addMediaIcon}>
            <Ionicons name="videocam-outline" size={28} color={COLORS.accentPurple} />
          </View>
          <Text style={styles.addMediaText}>Add Video</Text>
          <Text style={styles.addMediaSubtext}>Max 60 seconds</Text>
        </Pressable>
      </View>
    </View>
  );

  const renderCategories = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>
        Categories <Text style={styles.sectionTitleRequired}>*</Text>
      </Text>
      <Text style={styles.sectionSubtitle}>Select at least one category</Text>
      <View style={styles.categoriesGrid}>
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategories.includes(category.id);
          return (
            <Pressable
              key={category.id}
              style={[
                styles.categoryChip,
                isSelected && [
                  styles.categoryChipSelected,
                  { borderColor: category.color, backgroundColor: `${category.color}15` },
                ],
              ]}
              onPress={() => handleCategoryToggle(category.id)}
              android_ripple={{ color: COLORS.cardBorder }}
            >
              <Ionicons
                name={category.icon as any}
                size={16}
                color={isSelected ? category.color : COLORS.textSecondary}
              />
              <Text
                style={[
                  styles.categoryChipText,
                  isSelected && [styles.categoryChipTextSelected, { color: category.color }],
                ]}
              >
                {category.name}
              </Text>
              {isSelected && (
                <Ionicons name="checkmark-circle" size={16} color={category.color} />
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );

  const renderSettings = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Post Settings</Text>

      {/* Enable Comments */}
      <Pressable
        style={styles.settingRow}
        onPress={() => setEnableComments(!enableComments)}
        android_ripple={{ color: COLORS.cardBorder }}
      >
        <View style={styles.settingLeft}>
          <View
            style={[
              styles.settingIcon,
              { backgroundColor: 'rgba(79, 179, 180, 0.15)' },
            ]}
          >
            <Ionicons name="chatbubbles-outline" size={20} color={COLORS.secondary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Enable Comments</Text>
            <Text style={styles.settingDescription}>
              Allow others to comment on your post
            </Text>
          </View>
        </View>
        <View
          style={[
            styles.toggle,
            enableComments && styles.toggleActive,
          ]}
        >
          <View
            style={[
              styles.toggleThumb,
              enableComments && styles.toggleThumbActive,
            ]}
          />
        </View>
      </Pressable>

      {/* Community Guidelines */}
      <View style={styles.guidelinesCard}>
        <View style={styles.guidelinesHeader}>
          <Ionicons name="information-circle" size={20} color={COLORS.accentPurple} />
          <Text style={styles.guidelinesTitle}>Community Guidelines</Text>
        </View>
        <Text style={styles.guidelinesText}>
          Be respectful, supportive, and kind. Share your experiences while respecting
          others' privacy and boundaries.
        </Text>
        <Pressable style={styles.guidelinesLink}>
          <Text style={styles.guidelinesLinkText}>Read full guidelines</Text>
          <Ionicons name="arrow-forward" size={14} color={COLORS.secondary} />
        </Pressable>
      </View>
    </View>
  );

  const renderPublishButton = () => (
    <View
      style={[
        styles.publishContainer,
        {
          paddingBottom:
            Platform.OS === 'android' ? Math.max(insets.bottom, 16) + 16 : 16,
        },
      ]}
    >
      <Pressable
        style={[styles.publishButton, !canPublish && styles.publishButtonDisabled]}
        onPress={handlePublish}
        disabled={!canPublish}
        android_ripple={{ color: 'rgba(255,255,255,0.3)' }}
      >
        <LinearGradient
          colors={
            canPublish
              ? [COLORS.accent, COLORS.secondary]
              : ['#e0e0e0', '#d0d0d0']
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.publishButtonGradient}
        >
          <Ionicons
            name="send"
            size={20}
            color={canPublish ? COLORS.white : COLORS.textLight}
          />
          <Text
            style={[
              styles.publishButtonText,
              { color: canPublish ? COLORS.white : COLORS.textLight },
            ]}
          >
            Publish Post
          </Text>
        </LinearGradient>
      </Pressable>

      {!canPublish && (
        <Text style={styles.publishHint}>
          {postContent.trim().length === 0
            ? 'Write something to publish'
            : 'Select at least one category'}
        </Text>
      )}
    </View>
  );

  // ==================== MAIN RENDER ====================

  return (
    <View style={styles.container}>
      {renderHeader()}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingBottom: Platform.OS === 'android' ? 20 : 20,
          },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {renderUserInfo()}
        {renderPostTypes()}
        {renderContentInput()}
        {renderMediaAttachment()}
        {renderCategories()}
        {renderSettings()}
      </ScrollView>

      {renderPublishButton()}
    </View>
  );
}

// ==================== STYLES ====================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },

  // ========== HEADER ==========
  header: {
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
    paddingHorizontal: 20,
    paddingBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: FONTS.titleMedium,
    fontWeight: FONTS.weightBold,
    color: COLORS.textPrimary,
  },
  draftButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // ========== USER SECTION ==========
  userSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
  },
  userInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.cardBorder,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: FONTS.textLarge,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  userUsername: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
  },
  anonymousToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  anonymousText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textSecondary,
  },

  // ========== SECTIONS ==========
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: FONTS.titleSmall,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  sectionTitleRequired: {
    color: '#ff6b6b',
  },
  sectionSubtitle: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },

  // ========== POST TYPES ==========
  postTypesScroll: {
    gap: 12,
  },
  postTypeCard: {
    width: 140,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    shadowColor: '#f9f7f7ff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  postTypeCardSelected: {
    borderColor: COLORS.secondary,
    backgroundColor: 'rgba(79, 179, 180, 0.05)',
  },
  postTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(79, 179, 180, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  postTypeIconSelected: {
    backgroundColor: COLORS.secondary,
  },
  postTypeName: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  postTypeNameSelected: {
    color: COLORS.secondary,
  },
  postTypeDescription: {
    fontSize: FONTS.textTiny,
    color: COLORS.textLight,
    lineHeight: 14,
  },

  // ========== CONTENT INPUT ==========
  contentCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  contentInput: {
    fontSize: FONTS.textMedium,
    color: COLORS.textPrimary,
    minHeight: 150,
    lineHeight: 22,
  },
  charCountContainer: {
    alignItems: 'flex-end',
    marginTop: 8,
  },
  charCount: {
    fontSize: FONTS.textSmall,
    color: COLORS.textLight,
    fontWeight: FONTS.weightMedium,
  },
  charCountWarning: {
    color: '#ff6b6b',
  },

  // ========== MEDIA ATTACHMENT ==========
  mediaContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  addMediaButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderStyle: 'dashed',
  },
  addMediaIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(79, 179, 180, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  addMediaText: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  addMediaSubtext: {
    fontSize: FONTS.textTiny,
    color: COLORS.textLight,
  },

  // ========== CATEGORIES ==========
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 8,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
  },
  categoryChipSelected: {
    borderWidth: 2,
  },
  categoryChipText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightMedium,
    color: COLORS.textSecondary,
  },
  categoryChipTextSelected: {
    fontWeight: FONTS.weightSemiBold,
  },

  // ========== SETTINGS ==========
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(79, 179, 180, 0.2)',
    padding: 2,
    justifyContent: 'center',
    marginLeft: 12,
  },
  toggleActive: {
    backgroundColor: COLORS.accent,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },

  // ========== GUIDELINES ==========
  guidelinesCard: {
    backgroundColor: 'rgba(184, 164, 245, 0.08)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(184, 164, 245, 0.2)',
  },
  guidelinesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  guidelinesTitle: {
    fontSize: FONTS.textMedium,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.textPrimary,
  },
  guidelinesText: {
    fontSize: FONTS.textSmall,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  guidelinesLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  guidelinesLinkText: {
    fontSize: FONTS.textSmall,
    fontWeight: FONTS.weightSemiBold,
    color: COLORS.secondary,
  },

  // ========== PUBLISH BUTTON ==========
  publishContainer: {
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.cardBorder,
    paddingHorizontal: 20,
    paddingTop: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  publishButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  publishButtonDisabled: {
    shadowOpacity: 0,
    elevation: 0,
  },
  publishButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 10,
  },
  publishButtonText: {
    fontSize: FONTS.textLarge,
    fontWeight: FONTS.weightSemiBold,
  },
  publishHint: {
    fontSize: FONTS.textSmall,
    color: COLORS.textLight,
    textAlign: 'center',
    marginTop: 10,
  },
});