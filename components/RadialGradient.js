import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Defs, RadialGradient as SvgRadialGradient, Stop, Rect } from 'react-native-svg';

// True radial gradient component using SVG
// This creates an exact radial gradient matching the screenshot
// Colors: array of hex colors, e.g., ['#667eea', '#764ba2']
// centerX, centerY: 0-1 values (0.5 = center)
export default function RadialGradient({ 
  colors = ['#667eea', '#764ba2'], 
  style, 
  children,
  centerX = 0.5,  // 0.5 = center horizontally
  centerY = 0.3,  // 0.3 = upper third vertically
  radius = '80%'  // Percentage of screen size
}) {
  // Get dimensions inside the component
  const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
  
  // Ensure we have at least 2 colors
  const gradientColors = colors.length >= 2 ? colors : ['#667eea', '#764ba2'];
  
  // Convert centerX and centerY to percentages for SVG
  const cxPercent = `${centerX * 100}%`;
  const cyPercent = `${centerY * 100}%`;
  
  return (
    <View style={[styles.container, style]}>
      <Svg
        height={SCREEN_HEIGHT}
        width={SCREEN_WIDTH}
        style={StyleSheet.absoluteFill}
      >
        <Defs>
          <SvgRadialGradient
            id="radialGradient"
            cx={cxPercent}
            cy={cyPercent}
            r={radius}
            fx={cxPercent}
            fy={cyPercent}
          >
            {gradientColors.map((color, index) => (
              <Stop
                key={index}
                offset={`${(index / (gradientColors.length - 1)) * 100}%`}
                stopColor={color}
                stopOpacity="1"
              />
            ))}
          </SvgRadialGradient>
        </Defs>
        <Rect
          width="100%"
          height="100%"
          fill="url(#radialGradient)"
        />
      </Svg>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
});
