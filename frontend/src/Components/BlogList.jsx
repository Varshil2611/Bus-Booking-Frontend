import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Fetch blog data from an API
    axios
      .get("https://jsonplaceholder.typicode.com/comments") 
      .then((response) => {
        setBlogs(response.data); 
        setLoading(false);
      })
      .catch((error) => {
        setError("Error fetching blog data");
        setLoading(false);
      });
  }, []); 

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div>Loading...</div>
      </div>
    );
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="max-w mx-auto px-4 py-8 bg-gray-300">
      <h2 className="text-3xl font-bold text-center mb-8 text-black underline ">
        Latest Blog Posts
      </h2>

      <div className="grid  sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {blogs.slice(0, 20).map((blog) => (
          <div key={blog.id} className="bg-white p-6 rounded-xl shadow-2xl">
            <h3 className="text-xl font-semibold text-black">{blog.id}</h3>
            <p className="text-gray-500 text-sm mt-1">
              By {blog.name} | {blog.email}
            </p>
            <p className="text-gray-700 mt-4">{blog.body}</p>

            <Link
              to={`/blog/${blog.id}`}
              className="text-black mt-4 inline-block hover:text-gray-600"
            >
              Read More &rarr;
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
