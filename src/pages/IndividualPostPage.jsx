import { Link, useParams } from 'react-router';
import { useState, useEffect } from 'react';
import BlogPost from '../components/BlogPost';

export default function IndividualPostPage({ match }) {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [author, setAuthor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchPost() {
            setLoading(true);
            setError(false);
            try {
                const postResponse = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
                if (!postResponse.ok) {
                    throw new Error('Network response was not ok');
                }
                const postData = await postResponse.json();
                setPost(postData);

                const authorResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${postData.userId}`);
                if (!authorResponse.ok) {
                    throw new Error('Network response was not ok');
                }
                const authorData = await authorResponse.json();
                setAuthor(authorData);
            } catch (error) {
                console.error('Error fetching post or author:', error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (error || !post || !author) return <p>Error loading post.</p>;

    return (
        <div>
            <h1>Individual Post</h1>
            <BlogPost post={post} author={author} />
            <Link to="/posts">Back to all posts</Link>
        </div>
    );
}