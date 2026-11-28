import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function CommentForm({ onAddComment }) {
  const { user } = useContext(AuthContext);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (user && comment.trim()) {
      setSubmitting(true);
      setError(false);
      try {
        await onAddComment({ name: user, text: comment.trim() });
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
      <p><strong>Commenting as:</strong> {user} </p>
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