"use client";

import { useState, useEffect } from "react";

export default function NotesPage() {
    const [text, setText] = useState("");
    const [notes, setNotes] = useState([]);

    const loadNotes = async () => {
        try {
            const res = await fetch("/api/notes");
            const data = await res.json();

            // Ensure data is array
            if (Array.isArray(data)) {
                setNotes(data);
            } else {
                setNotes([]); // jodi error object ase
                console.error("Unexpected data format:", data);
            }
        } catch (error) {
            console.error("Failed to load notes:", error);
            setNotes([]); // fallback
        }
    };

    const addNote = async () => {
        if (!text) return;

        try {
            await fetch("/api/notes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text }),
            });
            setText("");
            loadNotes();
        } catch (error) {
            console.error("Failed to add note:", error);
        }
    };

    const deleteNote = async (id) => {
        try {
            await fetch("/api/notes", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            loadNotes();
        } catch (error) {
            console.error("Failed to delete note:", error);
        }
    };

    useEffect(() => {
        loadNotes();
    }, []);

    return (
        <div className="p-10 max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Notes</h1>
            <div className="flex gap-2 mb-4">
                <input
                    className="flex-1 border p-2 rounded"
                    placeholder="Write something..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={addNote}
                >
                    Add
                </button>
            </div>

            <ul className="space-y-3">
                {notes.map((item) => (
                    <li
                        key={item.id}
                        className="flex justify-between items-center border p-3 rounded"
                    >
                        {item.text}
                        <button
                            className="text-red-600 font-bold"
                            onClick={() => deleteNote(item.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
