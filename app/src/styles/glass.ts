import { Platform } from "react-native";

export const liquidGlass = {
  backgroundColor: "rgba(255,253,253,0.12)",
  borderWidth: 1,
  borderColor: "rgba(255,243,243,0.23)",
  shadowColor: "#000000",
  shadowOpacity: 0.1,
  shadowRadius: 10,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
  ...(Platform.OS === "web" ? {
    backdropFilter: "blur(6px)",
    WebkitBackdropFilter: "blur(6px)",
  } : {}),
} as any;

export const liquidGlassLight = {
  ...liquidGlass,
  backgroundColor: "rgba(255,255,255,0.22)",
  borderColor: "rgba(255,255,255,0.42)",
  shadowOpacity: 0.25,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 8 },
  elevation: 6,
  ...(Platform.OS === "web" ? {
    backdropFilter: "blur(18px) saturate(145%)",
    WebkitBackdropFilter: "blur(18px) saturate(145%)",
  } : {}),
};

export const glassSurface = {
  backgroundColor: "rgba(229,229,229,0.78)",
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.72)",
  shadowColor: "#000000",
  shadowOpacity: 0.18,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 5,
  ...(Platform.OS === "web" ? {
    backdropFilter: "blur(12px) saturate(120%)",
    WebkitBackdropFilter: "blur(12px) saturate(120%)",
  } : {}),
} as any;

export const navGlass = {
  ...liquidGlass,
  backgroundColor: "rgba(227,227,227,0.1)",
  borderColor: "rgba(255,255,255,0.05)",
  shadowOpacity: 0.25,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
  ...(Platform.OS === "web" ? {
    backdropFilter: "blur(2px)",
    WebkitBackdropFilter: "blur(2px)",
  } : {}),
};
