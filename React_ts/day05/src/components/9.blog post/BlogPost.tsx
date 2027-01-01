
import { Link, useParams, useNavigate } from "react-router-dom";

const posts = [
  { slug: "my-first-blog", title: "My First Blog" },
  { slug: "react-learning", title: "Learning React" },
];

// Posts List
export function PostList() {
  return (
    <div>
      <h1>All Posts</h1>

      <Link to="/posts/new">Create New Post</Link>

      {posts.map((post) => (
        <div key={post.slug}>
          <Link to={`/posts/${post.slug}`}>
            {post.title}
          </Link>
        </div>
      ))}
    </div>
  );
}

// Post Detail
export function PostDetail() {
  const { slug } = useParams();

  const post = posts.find((p) => p.slug === slug);

  if (!post) return <h2>Post Not Found</h2>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>This is the blog detail page.</p>
    </div>
  );
}

// Create Post
export function CreatePost() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Create New Post</h1>

      <input placeholder="Enter blog title" />

      <button onClick={() => navigate("/posts")}>
        Create
      </button>
    </div>
  );
}
