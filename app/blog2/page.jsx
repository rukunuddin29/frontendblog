"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Blog2List() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("https://backendblog-peach.vercel.app/api/blog2/");
        if (!res.ok) {
          setError("Failed to fetch blogs.");
          setLoading(false);
          return;
        }
        const data = await res.json();
        setBlogs(data.blogs || []);
        setLoading(false);
      } catch (err) {
        setError("Something went wrong while fetching blogs.");
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) return <p style={{ padding: "20px" }}>Loading blogs...</p>;
  if (error) return <p style={{ padding: "20px", color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>All Blogs</h1>
      <ul>
        {blogs.map((b) => (
          <li key={b.slug} style={{ marginBottom: "10px" }}>
            <Link href={`/blog2/${b.slug}`}>{b.title}</Link>
          </li>
        ))}
      </ul>
      {blogs.length === 0 && <p>No blogs found.</p>}
    </div>
  );
}
