import { router } from "expo-router";
import {
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        backgroundColor: COLORS.bg,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          marginBottom: 30,
          color: COLORS.text,
          textAlign: "center",
        }}
      >
        Welcome to MindCapsule
      </Text>

      <TouchableOpacity style={card} onPress={() => router.push("/quiz")}>
        <Text style={cardTitle}>🧩 Quiz Zone</Text>
        <Text style={cardDesc}>Test your knowledge with quick quizzes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card} onPress={() => router.push("/knowledge")}>
        <Text style={cardTitle}>💡 Knowledge Capsule</Text>
        <Text style={cardDesc}>Discover interesting facts instantly</Text>
      </TouchableOpacity>
    </View>
  );
}

const btn = {
  backgroundColor: "#22c55e",
  padding: 20,
  marginBottom: 15,
  borderRadius: 8,
};

const txt: TextStyle = {
  color: "#fff",
  fontSize: 18,
  textAlign: "center",
};
const card: ViewStyle = {
  backgroundColor: "#fff",
  padding: 20,
  borderRadius: 16,
  marginBottom: 16,
  elevation: 3, // Android shadow
};

const cardTitle: TextStyle = {
  fontSize: 18,
  fontWeight: "bold",
  marginBottom: 6,
  color: COLORS.text,
};

const cardDesc = {
  color: "#64748b",
};
