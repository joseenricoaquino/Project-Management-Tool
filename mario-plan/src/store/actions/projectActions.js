import { collection, addDoc, serverTimestamp, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../../config/fbConfig";

// Create a new project
export const createProject = (project) => {
  return async (dispatch) => {
    try {
      const docRef = await addDoc(collection(db, "projects"), {
        ...project,
        authorFirstName: "Don",
        authorLastName: "Ese",
        authorId: 12345,
        createdAt: serverTimestamp(),
      });

      dispatch({
        type: "CREATE_PROJECT",
        project: { id: docRef.id, ...project },
      });
    } catch (err) {
      dispatch({ type: "CREATE_PROJECT_ERROR", err });
    }
  };
};

// Fetch all projects from Firestore
export const fetchProjects = () => {
  return async (dispatch) => {
    try {
      const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);

      const projects = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      dispatch({ type: "FETCH_PROJECTS_SUCCESS", payload: projects });
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };
};
