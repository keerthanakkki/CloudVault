import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Linking } from "react-native";

export default function LinkCard({ link }) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => Linking.openURL(link.url)}
    >
      <Text style={styles.url}>{link.url}</Text>
      <Text style={styles.desc}>{link.description}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f1f5f9",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ccc"
  },
  url: {
    fontSize: 16,
    color: "#0ea5e9",
    marginBottom: 5,
  },
  desc: { color: "#444" }
});
