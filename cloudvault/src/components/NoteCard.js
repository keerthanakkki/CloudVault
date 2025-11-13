import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function NoteCard({ note }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.content}>{note.content}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f8fafc",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc"
  },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 5 },
  content: { color: "#555" }
});
