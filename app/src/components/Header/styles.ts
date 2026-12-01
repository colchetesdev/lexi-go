import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 64,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "rgba(255,243,243,0.23)",
  },
  textContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontFamily: "MontserratBold",
    fontSize: 24,
    letterSpacing: 0.3,
    color: "#FFF7F7",
    marginLeft: 8,
  },
  button: {
    minHeight: 32,
    justifyContent: "center",
    borderRadius: 16,
    paddingHorizontal: 4,
    backgroundColor: "rgba(255,253,253,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,243,243,0.23)",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  infoButton: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "rgba(255,253,253,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,243,243,0.23)",
  },
  buttonText: {
    fontFamily: "MontserratSemibold",
    fontSize: 12,
    color: "#FFF",
    letterSpacing: 0.35,
    marginHorizontal: 8,
  },
  buttonTextActive: {
    color: "#FFF3F3",
  },
});
