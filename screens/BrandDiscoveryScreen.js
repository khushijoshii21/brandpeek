import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { brands } from '../data/brands';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const SWIPE_THRESHOLD = 120;
const CARD_WIDTH = SCREEN_WIDTH * 0.9;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.7;

export default function BrandDiscoveryScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [likedBrands, setLikedBrands] = useState([]);
  const position = useRef(new Animated.ValueXY()).current;
  const handleSwipeRef = useRef(null);
  
  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
    outputRange: ['-30deg', '0deg', '30deg'],
  });

  const handleSwipe = useCallback((direction) => {
    setCurrentIndex((prevIndex) => {
      const currentBrand = brands[prevIndex];
      const nextIndex = prevIndex < brands.length - 1 ? prevIndex + 1 : 0;
      
      if (direction === 'right') {
        setLikedBrands((prev) => [...prev, currentBrand]);
      }

      Animated.timing(position, {
        toValue: {
          x: direction === 'right' ? SCREEN_WIDTH : -SCREEN_WIDTH,
          y: 0,
        },
        duration: 300,
        useNativeDriver: false,
      }).start(() => {
        position.setValue({ x: 0, y: 0 });
        setCurrentIndex(nextIndex);
      });

      return prevIndex;
    });
  }, [position]);

  // Update ref whenever handleSwipe changes
  handleSwipeRef.current = handleSwipe;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (evt, gestureState) => {
        position.setValue({ x: gestureState.dx, y: gestureState.dy });
      },
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx > SWIPE_THRESHOLD) {
          // Swipe right - like
          handleSwipeRef.current?.('right');
        } else if (gestureState.dx < -SWIPE_THRESHOLD) {
          // Swipe left - pass
          handleSwipeRef.current?.('left');
        } else {
          // Return to center
          Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const currentBrand = brands[currentIndex];
  const progress = ((currentIndex + 1) / brands.length) * 100;

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0a0a0f']}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Discover Brands</Text>
        <Text style={styles.subtitle}>
          {currentIndex + 1} of {brands.length}
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      <View style={styles.cardContainer}>
        {currentIndex < brands.length && (
          <Animated.View
            style={[
              styles.card,
              {
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate: rotate },
                ],
              },
            ]}
            {...panResponder.panHandlers}
          >
            <LinearGradient
              colors={['#1e3c72', '#2a5298', '#1e3c72']}
              style={styles.cardGradient}
            >
              <TouchableOpacity
                style={styles.cardContent}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('BrandDetails', { brand: currentBrand })}
              >
                <View style={styles.brandLogoContainer}>
                  <Text style={styles.brandLogo}>{currentBrand.logo}</Text>
                </View>
                <Text style={styles.brandName}>{currentBrand.name}</Text>
                <Text style={styles.brandTagline}>{currentBrand.tagline}</Text>
                <View style={styles.brandInfo}>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Category:</Text>
                    <Text style={styles.infoValue}>{currentBrand.category}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Founded:</Text>
                    <Text style={styles.infoValue}>{currentBrand.founded}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Location:</Text>
                    <Text style={styles.infoValue}>{currentBrand.location}</Text>
                  </View>
                </View>
                <Text style={styles.brandDescription}>{currentBrand.description}</Text>
                <Text style={styles.tapHint}>Tap for details</Text>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        )}

        {currentIndex >= brands.length && (
          <View style={styles.completedContainer}>
            <Text style={styles.completedTitle}>🎉 Discovery Complete!</Text>
            <Text style={styles.completedText}>
              You've discovered {brands.length} amazing brands
            </Text>
            <Text style={styles.completedText}>
              You liked {likedBrands.length} of them
            </Text>
            <TouchableOpacity
              style={styles.restartButton}
              onPress={() => {
                setCurrentIndex(0);
                setLikedBrands([]);
              }}
            >
              <Text style={styles.restartButtonText}>Discover Again</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actionButton, styles.passButton]}
          onPress={() => handleSwipe('left')}
          disabled={currentIndex >= brands.length}
        >
          <Text style={styles.actionButtonText}>✕ Pass</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.likeButton]}
          onPress={() => handleSwipe('right')}
          disabled={currentIndex >= brands.length}
        >
          <Text style={styles.actionButtonText}>♥ Like</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    marginBottom: 12,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4a9eff',
    borderRadius: 2,
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
  },
  cardGradient: {
    flex: 1,
    borderRadius: 24,
  },
  cardContent: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  brandLogoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  brandLogo: {
    fontSize: 64,
    marginBottom: 8,
  },
  brandName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },
  brandTagline: {
    fontSize: 16,
    color: '#e0e0e0',
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic',
  },
  brandInfo: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoLabel: {
    fontSize: 14,
    color: '#a0a0a0',
  },
  infoValue: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  brandDescription: {
    fontSize: 14,
    color: '#d0d0d0',
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 16,
  },
  tapHint: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  completedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  completedTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  completedText: {
    fontSize: 18,
    color: '#a0a0a0',
    marginBottom: 12,
    textAlign: 'center',
  },
  restartButton: {
    marginTop: 24,
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: '#4a9eff',
    borderRadius: 24,
  },
  restartButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  actionButton: {
    width: 120,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  passButton: {
    backgroundColor: '#ff4444',
  },
  likeButton: {
    backgroundColor: '#4a9eff',
  },
  actionButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});

