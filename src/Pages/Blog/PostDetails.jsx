import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import posts from "../../data.js";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaLink,
} from "react-icons/fa";
import Navbar from "../../components/Navbar.jsx";
import Comments from "../../components/Blog/Comments.jsx";
import Breadcrumb from "../../components/Breadcrumbs/Breadcrumb.jsx";
import Sidebar from "../../components/Sidebar/Sidebar.jsx";

export default function PostDetail() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const [copied, setCopied] = useState(false);

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-red-600">Post not found.</p>
        <Link to="/" className="text-blue-600 underline">
          Back to posts
        </Link>
      </div>
    );
  }

  const slugify = (text) =>
    text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const postUrl = `${window.location.origin}/post/${slugify(post.title)}`;
  const shareText = `Check this out! ${post.title}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(postUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = (platform) => {
    let url = "";
    switch (platform) {
      case "facebook":
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          postUrl
        )}`;
        break;
      case "twitter":
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
          shareText
        )}&url=${encodeURIComponent(postUrl)}`;
        break;
      case "linkedin":
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          postUrl
        )}`;
        break;
      default:
        return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT COLUMN - Main Post */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="lg:col-span-2 space-y-10"
        >
          <Breadcrumb
  items={[
    { label: "Home", path: "/" },
    { label: "Blog", path: "/blog" },
    { label: post.title } // current post
  ]}
/>


          {/* Hero Section */}
          <div>
            <div className="flex items-center text-sm text-gray-500 mb-3 space-x-2">
              <span>{post.date}</span>
              <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="text-3xl md:text-4xl pt-4 font-bold text-gray-900 mb-4 leading-snug">
              {post.title}
            </h1>

            <p className="text-gray-700 mb-6 text-lg leading-relaxed">
              {post.shortNote}
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <img
                src={post.adminAvatar}
                alt={post.admin}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-semibold">{post.admin}</p>
                <p className="text-sm text-gray-500">{post.adminPosition}</p>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <motion.img
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            src={post.image}
            alt={post.title}
            className="w-full h-[400px] md:h-[500px] object-cover rounded-xl shadow-lg"
          />

          {/* Post Content */}
          <p className="text-gray-800 text-lg leading-relaxed">
            {post.excerpt}
          </p>

          <section className="bg-gray-900 text-white p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-3">Introduction</h2>
            <p className="text-gray-100 leading-relaxed">{post.introduction}</p>
          </section>

          <section className="space-y-6">
            {post.contentImages?.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Content image ${idx + 1}`}
                className="w-full rounded-lg"
              />
            ))}
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {post.content}
            </p>
          </section>

          <section className="bg-gray-100 p-6 rounded-xl border-l-4 border-black">
            <h2 className="text-xl font-semibold mb-2">Conclusion</h2>
            <p className="text-gray-800">{post.conclusion}</p>
          </section>

          {/* Share Section */}
          <div className="pt-6 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-gray-700 font-medium">
              {post.shareNote || "Share this post:"}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 border rounded-full px-3 py-1.5 hover:bg-gray-100 transition"
              >
                <FaLink className="text-gray-600" />
                <span className="text-sm">
                  {copied ? "Copied!" : "Copy Link"}
                </span>
              </button>

              <button
                onClick={() => handleShare("facebook")}
                className="border p-2 rounded-full hover:bg-gray-100 transition"
              >
                <FaFacebookF className="text-blue-600" />
              </button>

              <button
                onClick={() => handleShare("twitter")}
                className="border p-2 rounded-full hover:bg-gray-100 transition"
              >
                <FaTwitter className="text-sky-400" />
              </button>

              <button
                onClick={() => handleShare("linkedin")}
                className="border p-2 rounded-full hover:bg-gray-100 transition"
              >
                <FaLinkedinIn className="text-blue-700" />
              </button>
            </div>
          </div>

          <Comments />
        </motion.div>

        {/* RIGHT COLUMN - Sidebar */}
        <Sidebar relatedPosts={relatedPosts} posts={posts} />
      </div>
    </>
  );
}
