// src/pages/BlogDetail.jsx

import React from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { blogPosts } from "../data/blogPosts"; // ✅ IMPORT ĐÚNG FILE DATA
import { CalendarDays, ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown"; // ✅ Để render Markdown

const BlogDetail = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-[#0b0f19] text-white">
        <Header />
        <div className="flex-grow flex flex-col items-center justify-center">
          <h1 className="text-4xl font-bold mb-4">Post not found</h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition"
          >
            <ArrowLeft size={18} /> Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-white flex flex-col">
      <Header />

      <main className="flex-grow max-w-3xl mx-auto px-6 py-28">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center gap-2 text-gray-400 mb-8">
          <CalendarDays size={18} /> {post.date}
        </div>

        <article className="prose prose-invert max-w-none leading-relaxed text-lg">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

        <div className="mt-12">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-3 border border-green-600 hover:bg-green-600 transition rounded"
          >
            <ArrowLeft size={18} /> Back to Blog
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogDetail;
