import { useEffect, useState } from "react";
import api from "../api/axios";
import NoteCard from "../components/NoteCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });
  const navigate = useNavigate();

  const loadNotes = async () => {
    try {
      const res = await api.get("/notes");
      setNotes(res.data);
    } catch (error) {
      console.error("Failed to load notes", error);
    }
  };

  const addNote = async () => {
    if (!form.title || !form.content) return;
    try {
      await api.post("/notes", form);
      setForm({ title: "", content: "" });
      loadNotes();
    } catch (error) {
      console.error("Failed to add note", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2 className="dashboard-title">My Notes</h2>
        <button onClick={logout} className="btn logout-btn">Logout</button>
      </div>

      <div className="note-form">
        <input
          placeholder="Title"
          value={form.title}
          onChange={e => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Content"
          rows="3"
          value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
        />
        <button onClick={addNote} className="btn add-btn">Add Note</button>
      </div>

      <div className="notes-grid">
        {notes.map(note => (
          <NoteCard key={note._id} note={note} refresh={loadNotes} />
        ))}
      </div>
    </div>
  );
}
