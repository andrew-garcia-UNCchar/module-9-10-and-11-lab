import { useState, useEffect, useContext } from "react";
import { Link } from "react-router";
import CommentForm from "./CommentForm";
import { AuthContext } from "../context/AuthContext";

export default function Comment({ postId }) {
    const { user } = useContext(AuthContext);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchComments() {
            setLoading(true);
            setError(false);
            try {
                const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setComments(data);
            } catch (error) {
                console.error('Error fetching comments:', error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchComments();
    }, [postId]);

    async function handleAddComment(newComment) {
        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                postId: postId,
                name: newComment.name,
                body: newComment.text,
            })
        };

        let response = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`, options);
        if (!response.ok) {
            response = await fetch('https://jsonplaceholder.typicode.com/comments', options);
        }

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        await response.json();

        setComments((currentComments) => [
            ...currentComments,
            {
                id: `new-${currentComments.length + 1}`,
                name: newComment.name,
                body: newComment.text,
            }
        ]);
    }

    return (
        <section className="comment">
            <h3>Comments</h3>
            
            {user ? (
                <CommentForm onAddComment={handleAddComment} />
            ) : (
                <p>
                    <Link to="/login">Login</Link> to add a comment.
                </p>
            )}

            <h4>Existing Comments:</h4>

            {loading ? (
                <p>Loading comments...</p>
            ) : error ? (
                <p>Error loading comments. Please try again later.</p>
            ) : comments.length === 0 ? (
                <p>No comments yet. Be the first to comment!</p>
            ) : (
                <ul>
                    {comments.map((comment) => (
                        <li key={comment.id}>
                            <p><strong>{comment.name}</strong></p>
                            <p>{comment.body}</p>
                        </li>
                    ))}
                </ul>
            )}
        </section>  
    );
}
