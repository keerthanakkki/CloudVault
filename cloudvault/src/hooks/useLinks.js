import { useState, useEffect } from "react";
import { db, auth } from "../config/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";

export default function useLinks() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "links"),
      where("uid", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setLinks(data);
    });

    return () => unsub();
  }, []);

  return { links };
}
