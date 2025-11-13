import React, { useLayoutEffect } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { signOut } from "firebase/auth";

import { auth } from "../config/firebase";
import useLinks from "../hooks/useLinks";
import LinkCard from "../components/LinkCard";

export default function LinksScreen({ navigation }) {
  const { links } = useLinks();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: true,
      title: "Saved Links",
      headerRight: () => (
        <TouchableOpacity onPress={() => navigation.navigate("AddLink")}>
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
      {links.length === 0 ? (
        <Text style={styles.empty}>No links yet. Add one!</Text>
      ) : (
        <FlatList
          data={links}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <LinkCard link={item} />}
        />
      )}

      <TouchableOpacity
        style={styles.bottomBtn}
        onPress={() => navigation.navigate("Notes")}
      >
        <Text style={styles.bottomBtnText}>← Back to Notes</Text>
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
