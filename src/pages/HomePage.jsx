import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useContext(AuthContext);

  return (
        <div className="home-page">
        <section className="welcome-section">
                <h1>Welcome to the Blog!</h1>
                <p>
                This is a simple blog application built with React. You can view posts, read comments, and share your thoughts.
                </p>

                {user && <p>Welcome back, {user}!</p>}

                <div className="home-buttons">
                    <Link to="/posts">Explore Blog</Link>
                    {!user && <Link to="/login">Login</Link>}
                </div>
            </section>
        
            <h2>Things to Do</h2>

            <div className="home-features">
                <section>
                    <h3>View Posts</h3>
                    <p>Browse through the latest blog posts and read interesting content.</p>
                </section>

                <section>
                    <h3>Share Your Thoughts</h3>
                    <p>Login to comment on blog posts</p>
                </section>

                <section>
                    <h3>Get Conneceted</h3>
                    <p>Engage with the community by commenting on posts and connecting with other users.</p>
                </section>
            </div>
        </div>
    );
}
