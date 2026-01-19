import React, { useState } from "react";

const App = () => {
  // state for the input
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  // state for the list
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "Next js video",
      details: "frontend and backend will be completed in this video",
    },
    {
      id: 2,
      title: "jeena chahta hun",
      details: "jab tak upar vala chahe",
    },
    {
      id: 3,
      title: "react ki video complete",
      details: "with full efforts",
    },
    {
      id: 4,
      title: "react on the sarthak",
      details: "happy",
    },
  ]);

  // add note handler
  const handleAddNote = (e) => {
    e.preventDefault(); // prevent page refresh

    // prevent empty note
    if (!title.trim() && !details.trim()) return;

    const newNote = {
      id: Date.now(),
      title: title.trim() || "Untitled",
      details: details.trim(),
    };

    // add new note at the beginning
    setNotes((prevNotes) => [newNote, ...prevNotes]);

    // clear inputs
    setTitle("");
    setDetails("");
  };

  // delete note handler
  const handleDeleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-start p-6 md:p-10">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* left section */}
        <section>
          <h2 className="text-4xl md:text-4xl font-bold mb-8">Add Notes</h2>
          <div className="border border-gray-700 rounded-2xl p-6 md:p-8 bg-gradient-to-br from-gray-900 to-gray-800 shadow-lg">
            <form className="space-y-5" onSubmit={handleAddNote}>
              {/* title add */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl bg-black/40 border border-gray-600 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 placeholder:text-gray-500"
                  placeholder="Enter your title"
                />
              </div>

              {/* details */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Details
                </label>
                <textarea
                  rows={5}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Write your own note here..."
                  className="w-full rounded-xl bg-black/40 border border-gray-600 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 placeholder:text-gray-500 resize-none"
                ></textarea>
              </div>

              {/* button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-yellow-300 text-black font-semibold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition transform duration-150"
                >
                  + Add Note
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* right section */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Recent Notes</h2>
          <div className="flex flex-wrap gap-8">
            {notes.length === 0 && (
              <p className="text-gray-400 text-sm">No notes yet. Add one!</p>
            )}

            {notes.map((note) => (
              <div
                key={note.id}
                className="w-48 h-60 bg-yellow-100 rounded-xl shadow-md flex flex-col justify-between p-4"
              >
                <div>
                  <h3 className="font-bold text-sm text-black mb-1 overflow-hidden">
                    {note.title}
                  </h3>
                  <p className="text-xs text-gray-800 leading-snug overflow-hidden">
                    {note.details}
                  </p>
                </div>

                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="mt-3 w-full text-xs font-semibold bg-red-500 text-white py-1.5 rounded-lg hover:bg-red-600 active:scale-95 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
