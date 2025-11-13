import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../config/firebase";

export default function AddNoteScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const saveNote = async () => {
    if (title.trim().length === 0) return alert("Title is required");

    await addDoc(collection(db, "notes"), {
      title,
      content,
      uid: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Title"
        style={styles.input}
        onChangeText={setTitle}
      />
      <TextInput
        placeholder="Content"
        style={[styles.input, styles.bigInput]}
        multiline
        onChangeText={setContent}
      />

      <TouchableOpacity style={styles.btn} onPress={saveNote}>
        <Text style={styles.btnText}>Save Note</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15 },
  input: {
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10
  },
  bigInput: { height: 150, textAlignVertical: "top" },
  btn: {
    padding: 15,
    backgroundColor: "#22c55e",
    borderRadius: 8,
  },
  btnText: { textAlign: "center", color: "white", fontSize: 18 }
});
