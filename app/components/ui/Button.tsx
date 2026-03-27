import React, { type ReactNode } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  type GestureResponderEvent,
  type Insets,
} from 'react-native';
import { Spacing } from '../../theme';

export interface ButtonProps {
  title?: string;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: string;
  iconStyle?: StyleProp<TextStyle>;
  trailingIcon?: string;
  trailingIconStyle?: StyleProp<TextStyle>;
  activeOpacity?: number;
  disabled?: boolean;
  hitSlop?: Insets;
  accessibilityLabel?: string;
  children?: ReactNode;
  /** Gap between leading icon and title (ignored when using `children`) */
  contentGap?: number;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  style,
  textStyle,
  icon,
  iconStyle,
  trailingIcon,
  trailingIconStyle,
  activeOpacity = 0.85,
  disabled = false,
  hitSlop,
  accessibilityLabel,
  children,
  contentGap = Spacing.sm,
}) => {
  if (children != null) {
    return (
      <TouchableOpacity
        style={style}
        onPress={onPress}
        activeOpacity={activeOpacity}
        disabled={disabled}
        hitSlop={hitSlop}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="button"
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={style}
      onPress={onPress}
      activeOpacity={activeOpacity}
      disabled={disabled}
      hitSlop={hitSlop}
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="button"
    >
      <View style={[styles.labelRow, { gap: contentGap }]}>
        {icon ? <Text style={iconStyle}>{icon}</Text> : null}
        {title ? <Text style={textStyle}>{title}</Text> : null}
        {trailingIcon ? (
          <Text style={trailingIconStyle}>{trailingIcon}</Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default Button;
