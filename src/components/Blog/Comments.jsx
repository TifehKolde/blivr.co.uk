import { useState } from "react";

export default function Comments() {
  const [comments, setComments] = useState([
    { id: 1, name: "Kelechi Agbafor", text: "This is a great article!" },
    { id: 2, name: "Jane Smith", text: "Very informative, thanks for sharing!" },
  ]);
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setComments([
      ...comments,
      { id: Date.now(), name: "Anonymous", text: newComment },
    ]);
    setNewComment("");
  };

  // Get initials from name
  const getInitials = (name) =>
    name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold mb-4">Comments</h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write your comment..."
          className="w-full border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-navy"
          rows="4"
        ></textarea>
        <button
          type="submit"
          className="bg-navy text-white px-4 py-2 rounded-lg hover:bg-navy/90"
        >
          Post Comment
        </button>
      </form>

      {/* Comment List */}
      <div className="mt-6 space-y-4">
        {comments.map((c) => (
          <div key={c.id} className="flex items-start gap-3 border-b pb-4">
            {/* Avatar */}
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-navy text-white font-semibold">
              {getInitials(c.name)}
            </div>
            {/* Comment Content */}
            <div>
              <p className="font-medium">{c.name}</p>
              <p className="text-gray-700 text-sm">{c.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
