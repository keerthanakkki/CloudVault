import React, { useLayoutEffect } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

import useNotes from "../hooks/useNotes";
import NoteCard from "../components/NoteCard";

export default function NotesScreen({ navigation }) {
  const { notes } = useNotes();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: "Your Notes",
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate("AddNote")}>
          <Text style={{ color: "blue", marginRight: 15, fontSize: 16 }}>+ Add</Text>
        </TouchableOpacity>
      ),
      headerLeft: () => (
        <TouchableOpacity onPress={() => signOut(auth)}>
          <Text style={{ color: "red", marginLeft: 15, fontSize: 16 }}>Logout</Text>
        </TouchableOpacity>
      )
    });
  }, []);

  return (
    <View style={styles.container}>
      {notes.length === 0 ? (
        <Text style={styles.empty}>No notes yet. Add one!</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NoteCard note={item} />}
        />
      )}

      <TouchableOpacity
        style={styles.bottomBtn}
        onPress={() => navigation.navigate("Links")}
      >
        <Text style={styles.bottomBtnText}>Go to Links →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  empty: { textAlign: "center", marginTop: 20, color: "gray" },
  bottomBtn: {
    padding: 15,
    backgroundColor: "#3b82f6",
    borderRadius: 8,
    marginTop: 10
  },
  bottomBtnText: { color: "white", textAlign: "center", fontSize: 16 }
});
