import { router } from "expo-router";
import {
    Text,
    TextInput,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function Login() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: COLORS.index,
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "bold",
          marginBottom: 8,
          color: COLORS.primary,
        }}
      >
        MindCapsule
      </Text>

      <Text style={{ color: "#2078f4", marginBottom: 30 }}>
        Learn. Discover. Challenge your mind.
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="#94a3b8"
        style={[input, { color: "#0f172a" }]}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        placeholderTextColor="#94a3b8"
        style={[input, { color: "#0f172a" }]}
      />

      <TouchableOpacity
        style={btnPrimary}
        onPress={() => router.replace("/home")}
      >
        <Text style={btnText}>LOGIN</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace("/home")}>
        <Text
          style={{ marginTop: 16, textAlign: "center", color: COLORS.accent }}
        >
          Continue as Guest
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const input = {
  backgroundColor: "#fbf7f7",
  padding: 14,
  borderRadius: 10,
  marginBottom: 14,
  borderWidth: 1,
  borderColor: "#e2e8f0",
};

const btnPrimary: ViewStyle = {
  backgroundColor: COLORS.primary,
  padding: 16,
  borderRadius: 12,
  alignItems: "center",
  marginTop: 10,
};

const btnText: TextStyle = {
  color: "#fff",
  fontSize: 16,
  fontWeight: "600",
};
