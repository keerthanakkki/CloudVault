import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../config/firebase";

export default function AddLinkScreen({ navigation }) {
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");

  const saveLink = async () => {
    if (!url.startsWith("http")) return alert("Enter a valid URL");

    await addDoc(collection(db, "links"), {
      url,
      description,
      uid: auth.currentUser.uid,
      createdAt: serverTimestamp()
    });

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter URL"
        style={styles.input}
        onChangeText={setUrl}
      />

      <TextInput
        placeholder="Description"
        style={[styles.input, styles.bigInput]}
        onChangeText={setDescription}
      />

      <TouchableOpacity style={styles.btn} onPress={saveLink}>
        <Text style={styles.btnText}>Save Link</Text>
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
  bigInput: { height: 80, textAlignVertical: "top" },
  btn: {
    padding: 15,
    backgroundColor: "#22c55e",
    borderRadius: 8,
  },
  btnText: { textAlign: "center", color: "white", fontSize: 18 }
});
