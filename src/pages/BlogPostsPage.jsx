import { Link } from 'react-router';
import { useState, useEffect } from 'react';

export default function BlogPostsPage() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchPosts() {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts');

                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                setPosts(data);
            }
            catch (error) {
                console.error('Error fetching posts:', error);
                setError(true);
            }
            finally {
                setLoading(false);
            }
        }
    
        fetchPosts();
    }, []);

    return (
        <div>
            <h1>Blog Posts</h1>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>Error loading posts. Please try again later.</p>
            ) : (
                posts.map(post => (
                    <article className="blog-post" key={post.id}>
                        <h2>
                            <Link to={`/posts/${post.id}`}>{post.title}</Link>
                        </h2>
                        <p>{post.body.substring(0, 100)}...</p>
                        <Link to={`/posts/${post.id}`}>Read more</Link>
                    </article>
                ))
            )}
        </div>
    );
}
