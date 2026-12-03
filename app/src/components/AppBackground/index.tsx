import { ReactNode, useEffect, useId, useRef } from "react";
import { ImageBackground, StyleProp, StyleSheet, View, ViewStyle } from "react-native";

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

export default function AppBackground({ children, style }: Props) {
  return (
    <ImageBackground source={require("../../../assets/figma-mountain-bg.png")} resizeMode="cover" style={[styles.container, style]} imageStyle={styles.image}>
      {children}
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, minHeight: 0, overflow: "hidden", backgroundColor: "#C28054" },
  image: { width: "100%", height: "100%" },
});
