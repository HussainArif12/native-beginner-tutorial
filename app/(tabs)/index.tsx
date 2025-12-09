import ExpoBatteryModule from "@/modules/expo-battery/src/ExpoBatteryModule";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const batteryLevel = ExpoBatteryModule.getBatteryLevel();
  return (
    <SafeAreaView>
      <Text style={{ color: "white", fontSize: 18 }}>
        Current Battery Level: {batteryLevel}
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
