import { useState } from "react";  
import Comment from "./Comment";

export default function BlogPost({ post, author }) {
    const [liked, setLiked] = useState(false);

    return (
        <article className="blog-post">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <p><strong>Author:</strong> {author.name}</p>
            <p><strong>Email:</strong> {author.email}</p>

            <button onClick={() => setLiked(!liked)}>
                {liked ? "Unlike" : "Like"}
            </button>

            <Comment postId={post.id} />

        </article>
    );
}