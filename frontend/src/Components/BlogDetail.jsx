// src/components/BlogDetail.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Correct import for useNavigate
import axios from "axios";


const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Correct usage of useNavigate

  const back = () => {
    navigate("/bloglist"); 
  };

  useEffect(() => {
 
    axios
      .get(`https://jsonplaceholder.typicode.com/comments/${id}`) 
      .then((response) => {
        setBlog(response.data); 
        setLoading(false);
      })
      .catch((error) => {
        setError("Error fetching blog details");
        setLoading(false);
      });
  }, [id]); 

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

  if (!blog) {
    return <div>Blog not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-center font-bold text-3xl mb-10 underline">Blog Detail</h1>
      <h1 className="text-3xl font-bold text-black mb-4">{blog.id}</h1>
      <p className="text-gray-500 text-sm mb-4">
        By {blog.name} | {blog.email}
      </p>
      <p className="text-gray-700 text-lg mb-6">{blog.body}</p>
      <button
        className="btn text-black bg-white-500 p-2  shadow-sm rounded"
        onClick={back}
      >
      &larr; Back
    </button>
    </div>  
  );
};

export default BlogDetail;
