import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useState, useEffect, createContext, useContext } from "react";


const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [inLibrary, setLibrary] = useState([]);
  const [read, setRead] = useState([]);
  const [ready, setReady] = useState(false);

  const reloadStorage = useCallback(async () => {
      try {
        const [savedLibrary, savedRead] = await Promise.all([
          AsyncStorage.getItem("inLibrary"),
          AsyncStorage.getItem("read"),
        ]);

        const parsedLib = savedLibrary ? JSON.parse(savedLibrary) : [];
        const parsedRead = savedRead ? JSON.parse(savedRead) : [];

        setLibrary(Array.isArray(parsedLib) ? parsedLib : []);
        setRead(Array.isArray(parsedRead) ? parsedRead : []);
      } catch (err) {
        console.error("Erreur lors du chargement de la library :", err);
      } finally {
        setReady(true);
      }
  }, []);

  useEffect(() => {
      reloadStorage();
    }, [reloadStorage]);

  const OnRead = useCallback(
      async (slugBook) => {
        if (!slugBook) return;
        const updatedRead = read.includes(slugBook)
          ? read.filter((slug) => slug !== slugBook)
          : [...read, slugBook];

        setRead(updatedRead);
        try {
          await AsyncStorage.setItem("read", JSON.stringify(updatedRead));
        } catch (err) {
          console.error("Erreur sauvegarde read :", err);
        }
      },
      [read]
    );

    const OnLibrary = useCallback(
      async (slugBook) => {
        if (!slugBook) return;
        const updatedLibrary = inLibrary.includes(slugBook)
          ? inLibrary.filter((slug) => slug !== slugBook)
          : [...inLibrary, slugBook];

        setLibrary(updatedLibrary);
        try {
          await AsyncStorage.setItem("inLibrary", JSON.stringify(updatedLibrary));
        } catch (err) {
          console.error("Erreur sauvegarde inLibrary :", err);
        }
      },
      [inLibrary]
    );

    const resetLibrary = useCallback(async () => {
      try {
        await AsyncStorage.multiRemove(["inLibrary", "read"]);
        setLibrary([]);
        setRead([]);
      } catch (err) {
        console.error("Erreur lors de la réinitialisation :", err);
      }
    }, []);

    return (
        <LibraryContext.Provider
          value={{
            inLibrary,
            read,
            ready,
            OnLibrary,
            OnRead,
            reloadStorage,
            resetLibrary
          }}
        >
          {children}
        </LibraryContext.Provider>
      );

}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error("useLibrary doit être utilisé dans un LibraryProvider");
  }
  return ctx;
}
