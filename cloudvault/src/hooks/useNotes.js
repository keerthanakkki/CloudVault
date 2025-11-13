import { useState, useEffect } from "react";
import { db, auth } from "../config/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";

export default function useNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "notes"),
      where("uid", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setNotes(data);
    });

    return () => unsub();
  }, []);

  return { notes };
}
