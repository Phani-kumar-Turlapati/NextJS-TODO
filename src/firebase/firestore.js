import { db } from "./clientApp";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

export const addTodoToFirestore = async (userId, todo) => {
  try {
    const docRef = await addDoc(collection(db, "todos"), {
      userId,
      text: todo.text,
      completed: todo.completed,
      id: todo.id,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding todo:", error);
  }
};

export const getUserTodos = async (userId) => {
  try {
    const q = query(
      collection(db, "todos"), 
      where("userId", "==", userId)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.data().id,
      text: doc.data().text,
      completed: doc.data().completed
    }));
  } catch (error) {
    console.error("Error fetching todos:", error);
    return [];
  }
};

export const deleteTodoFromFirestore = async (userId, todoId) => {
  try {
    const q = query(
      collection(db, "todos"),
      where("userId", "==", userId),
      where("id", "==", todoId)
    );
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach(async (document) => {
      await deleteDoc(doc(db, "todos", document.id));
    });
  } catch (error) {
    console.error("Error deleting todo:", error);
  }
};
