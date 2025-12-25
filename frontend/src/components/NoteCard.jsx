import { useState } from "react";
import axios from "axios";

export default function NoteCard({ note, refresh }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    try {
        const token = localStorage.getItem("token");
        const url = `http://localhost:5000/api/notes/${note._id}`;
        
        console.log("Deleting note:", url);

        await axios.delete(url, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        console.log("Delete successful");
        refresh();
    } catch (error) {
        console.error("Delete failed:", error);
        alert("Failed to delete note: " + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="note-card">
      <div>
        <h4 className="note-title">{note.title}</h4>
        <p className="note-content">{note.content}</p>
      </div>
      
      {showConfirm ? (
        <div className="delete-confirm">
          <span>Delete?</span>
          <button onClick={handleDelete} className="confirm-yes-btn">Yes</button>
          <button onClick={() => setShowConfirm(false)} className="confirm-no-btn">No</button>
        </div>
      ) : (
        <button onClick={() => setShowConfirm(true)} className="delete-btn">Delete</button>
      )}
    </div>
  );
}
