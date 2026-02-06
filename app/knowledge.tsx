import { useEffect, useState } from "react";
import {
    Text,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { COLORS } from "../constants/colors";

export default function Knowledge() {
  const [fact, setFact] = useState("");

  const loadFact = async () => {
    const res = await fetch(
      "https://uselessfacts.jsph.pl/random.json?language=en",
    );
    const data = await res.json();
    setFact(data.text);
  };

  useEffect(() => {
    loadFact();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: COLORS.bg,
      }}
    >
      <View style={quizCard}>
        <Text
          style={{
            fontSize: 18,
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {fact}
        </Text>

        <TouchableOpacity style={btnAccent} onPress={loadFact}>
          <Text style={btnText}>New Capsule</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const btn = {
  backgroundColor: "#0ea5e9",
  padding: 15,
  marginTop: 20,
  borderRadius: 6,
};
const btnAccent: ViewStyle = {
  backgroundColor: COLORS.accent,
  padding: 14,
  borderRadius: 12,
  alignItems: "center",
};
const btnText: TextStyle = {
  color: "#fff",
  fontSize: 16,
};
const quizCard = {
  backgroundColor: "#aad8f9",
  padding: 24,
  borderRadius: 16,
};
