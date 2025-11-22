"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!slug) return;

    const fetchBlog = async () => {
      try {
        const res = await fetch(`https://backendblog-peach.vercel.app/api/blog2/${slug}`);
        if (!res.ok) {
          if (res.status === 404) {
            setError("Blog not found.");
          } else {
            setError("Something went wrong.");
          }
          setLoading(false);
          return;
        }

        const data = await res.json();
        setBlog(data.blog);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch blog.");
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (loading) return <p style={{ padding: "20px" }}>Loading blog...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <p>
        <strong>Slug:</strong> {blog.slug}
      </p>
      <p>
        <strong>Created At:</strong>{" "}
        {new Date(blog.createdAt).toLocaleString()}
      </p>
      <p>
        <strong>Updated At:</strong>{" "}
        {new Date(blog.updatedAt).toLocaleString()}
      </p>
    </div>
  );
}
