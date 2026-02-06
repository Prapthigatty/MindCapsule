import { useState } from "react";
import { Text, TextStyle, TouchableOpacity, View } from "react-native";
import { COLORS } from "../constants/colors";

const quiz = [
  {
    q: "Which language runs in the browser?",
    options: ["Java", "C", "JavaScript"],
    ans: "JavaScript",
  },
  {
    q: "What does CPU stand for?",
    options: [
      "Central Process Unit",
      "Central Processing Unit",
      "Computer Power Unit",
    ],
    ans: "Central Processing Unit",
  },
  {
    q: "Which animal can sleep for three years?",
    options: ["Snail", "Bear", "Tortoise"],
    ans: "Snail",
  },
];

export default function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);

  const answer = (opt: string) => {
    if (opt === quiz[i].ans) setScore(score + 1);
    if (i + 1 < quiz.length) setI(i + 1);
    else alert(`Quiz finished! Score: ${score + 1}`);
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: COLORS.bg,
        justifyContent: "center",
        padding: 20,
      }}
    >
      <View style={quizCard}>
        <Text style={question}>{quiz[i].q}</Text>

        {quiz[i].options.map((o, idx) => (
          <TouchableOpacity
            key={idx}
            style={optionBtn}
            onPress={() => answer(o)}
          >
            <Text style={{ textAlign: "center" }}>{o}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const btn = {
  borderWidth: 1,
  padding: 12,
  marginTop: 10,
  borderRadius: 6,
};
const quizCard = {
  backgroundColor: "#fff",
  padding: 24,
  borderRadius: 16,
};

const question: TextStyle = {
  fontSize: 18,
  fontWeight: "600",
  marginBottom: 20,
  textAlign: "center",
};

const optionBtn = {
  padding: 14,
  borderRadius: 12,
  borderWidth: 1,
  borderColor: "#c7d2fe",
  marginBottom: 12,
};
