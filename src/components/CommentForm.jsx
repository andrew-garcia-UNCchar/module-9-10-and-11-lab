import { useState } from "react";

export default function CommentForm({ onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() && comment.trim()) {
      setSubmitting(true);
      setError(false);
      try {
        await onAddComment({ name: name.trim(), text: comment.trim() });
        setName("");
        setComment("");
      } catch (err) {
        console.error("Error adding comment:", err);
        setError(true);
      } finally {
        setSubmitting(false);
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <textarea
        placeholder="Your comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? "Posting..." : "Add Comment"}
      </button>
      {error && <p style={{ color: "red" }}>Error submitting comment. Please try again.</p>}
    </form>
  ); 
}