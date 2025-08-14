import { PropsWithChildren, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { useColorScheme } from '@/hooks/useColorScheme';

export function Collapsible({ children, title }: PropsWithChildren & { title: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const theme = useColorScheme() ?? 'light';

  // Animation for height
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    const newValue = !isOpen;
    setIsOpen(newValue);

    Animated.timing(animatedHeight, {
      toValue: newValue ? 1 : 0,
      duration: 250,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();

    Animated.timing(rotateAnim, {
      toValue: newValue ? 1 : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const heightInterpolation = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 100], // adjust 100 to fit your content height
  });

  const rotateInterpolation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '90deg'],
  });

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity
        style={[styles.heading, { backgroundColor: '#B71C1C' }]} // TUT red
        onPress={toggle}
        activeOpacity={0.8}>
        
        <Animated.View style={{ transform: [{ rotate: rotateInterpolation }] }}>
          <IconSymbol
            name="chevron.right"
            size={20}
            weight="medium"
            color="#fff"
          />
        </Animated.View>

        <ThemedText type="defaultSemiBold" style={styles.title}>
          {title}
        </ThemedText>
      </TouchableOpacity>

      <Animated.View style={[styles.content, { height: heightInterpolation }]}>
        {isOpen && children}
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
  },
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    flexShrink: 1,
  },
  content: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: 'hidden',
  },
});
