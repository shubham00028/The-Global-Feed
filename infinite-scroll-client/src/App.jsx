import { useState, useEffect } from "react";
import { Virtuoso } from "react-virtuoso";

function App() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL
    fetch(`${API_URL}/api/posts?page=${page}&limit=15`)
      .then((res) => res.json())
      .then((data) => {
        setPosts((pervPosts) => {
          const incomingPosts = data.data;

          const uniquePosts = incomingPosts.filter(
            (newPost) =>
              !pervPosts.some((pervPost) => pervPost._id === newPost._id),
          );

          return [...pervPosts, ...uniquePosts];
        });
        sethasMore(data.hasMore);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, [page]);

  const loadMore = () => {
    if (hasMore) {
      setPage((pervPage) => pervPage + 1);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          position: "sticky",
          top: 0,
          backgroundColor: "#222",
          color: "white",
          padding: "15px",
          zIndex: 100,
        }}
      >
        The Global Feed
      </h1>

      <Virtuoso
        style={{ height: "800px", margin: "20px 0" }}
        data={posts}
        endReached={loadMore}
        overscan={300}
        itemContent={(index, post) => (
          <div key={post._id} style={postStyle}>
            <div
              style={{
                width: "100%",
                height: "300px",
                borderRadius: "4px",
                overflow: "hidden",
                marginBottom: "15px",
              }}
            >
              <img
                src={post.imageUrl}
                alt={post.title}
                style={{ width: "100%", objectFit: "cover" }}
                loading="lazy"
              />
            </div>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <small style={{ color: "#888" }}>Post ID: {post.postNumber}</small>
          </div>
        )}
        components={{
          Footer: () => {
            if (!hasMore) {
              return (
                <div
                  style={{
                    padding: "2rem",
                    textAlign: "center",
                    color: "grey",
                  }}
                >
                  You have reached the end of the internet.
                </div>
              );
            }

            return (
              <div>
                <SkeletonPost />
                <SkeletonPost />
              </div>
            );
          },
        }}
      />
    </div>
  );
}

const postStyle = {
  padding: "25px",
  marginBottom: "20px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  backgroundColor: "#f9f9f9",
  boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
};

const SkeletonPost = () => {
  return (
    <div style={postStyle}>
      <div
        className="skeleton-box"
        style={{ height: "300px", width: "100%", marginBottom: "20px" }}
      ></div>
      <div
        className="skeleton-box"
        style={{ height: "24px", width: "60%", marginBottom: "20px" }}
      ></div>
      <div
        className="skeleton-box"
        style={{ height: "16px", width: "100%", marginBottom: "10px" }}
      ></div>
      <div
        className="skeleton-box"
        style={{ height: "16px", width: "100%", marginBottom: "10px" }}
      ></div>
      <div
        className="skeleton-box"
        style={{ height: "16px", width: "80%", marginBottom: "20px" }}
      ></div>
      <div
        className="skeleton-box"
        style={{ height: "12px", width: "15%" }}
      ></div>
    </div>
  );
};

export default App;
