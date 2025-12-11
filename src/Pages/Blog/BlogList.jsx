import React, { useState } from 'react';
import Navbar from '../../components/Navbar.jsx';
import { Search } from "lucide-react";
import PostCardsGrid from '../../components/Blog/PostCardsGrid.jsx';
import posts from '../../data.js';
import Newsletter from '../../components/Newsletter/NewsLetter.jsx';
import { Helmet } from "react-helmet-async";

export default function BlogList() {
  const categories = ["Categories", ...Array.from(new Set(posts.map(post => post.category)))];
  const [selectedCategory, setSelectedCategory] = useState("Categories");

  // Main search input
  const [mainSearch, setMainSearch] = useState("");

  // Sidebar search input
  const [sidebarSearch, setSidebarSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const filteredPostsMain = posts.filter(post => {
    const matchesCategory = selectedCategory === "Categories" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(mainSearch.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(mainSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedFilteredPosts = [...filteredPostsMain].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const filteredCategories = categories.filter(category =>
    category.toLowerCase().includes(sidebarSearch.toLowerCase())
  );

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = sortedFilteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  const totalPages = Math.ceil(sortedFilteredPosts.length / postsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* SEO */}
      <Helmet>
        <title>Our Blog || Blivr Ltd | Creative Multimedia & Media Communications Agency UK</title>
        <meta
          name="description"
          content="Learn about Blivr Ltd — a dynamic multimedia and communications agency in Kettering, UK. We specialize in design, video, photography, branding, and digital storytelling."
        />
        <meta name="keywords" content="Blivr Ltd, multimedia agency, UK media company, video production, branding, photography, digital marketing" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Navbar />

      {/* Hero Section - Full Width */}
      <section className="w-full bg-navy py-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-2xl md:text-3xl pt-4 lg:text-4xl font-extrabold text-white">
            Resources and Insights
          </h1>
          <p className="text-white/80 mt-4 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            The latest industry news, interviews, technologies, and resources.
          </p>

          {/* Search Form */}
          <form className="max-w-xl mx-auto mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <input
              type="text"
              placeholder="Enter to search blog"
              value={mainSearch}
              onChange={(e) => setMainSearch(e.target.value)}
              className="flex-1 px-4 py-3 rounded-md text-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary h-12"
            />
            <button
              type="submit"
              className="h-12 px-8 bg-[#AF3B01] text-white rounded-md hover:bg-[#8c3000] transition cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Main Blog + Sidebar */}
      <div className="px-4 sm:px-8 max-w-7xl mx-auto mt-10 flex flex-col md:flex-row md:gap-8">
        {/* Main Content */}
        <section className="flex-1 order-1 md:order-1">
          <PostCardsGrid posts={currentPosts} />

          {/* Pagination */}
          <div className="flex justify-center items-center border-t border-gray-300 mt-8 pt-4 space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center px-4 py-2 border rounded-md ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              <span className="mr-2">←</span> Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handlePageChange(index + 1)}
                className={`px-4 py-2 border rounded-md ${
                  currentPage === index + 1
                    ? "bg-[#f9fafb] text-navy border-gray-200"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`flex items-center px-4 py-2 border rounded-md ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              Next <span className="ml-2">→</span>
            </button>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0 mb-6 md:mb-0 order-2 md:order-2 sticky top-20">
          {/* Sidebar Search */}
          <div className="relative mb-6">
            <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </span>
            <input
              type="search"
              placeholder="Search categories"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Categories */}
          <div>
            <ul className="space-y-2">
              {filteredCategories.map(category => (
                <li key={category}>
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className={`text-left w-full ${
                      selectedCategory === category
                        ? 'text-navy font-bold px-3 py-2 rounded-md bg-gray-100'
                        : 'text-gray-700 px-3 hover:text-navy hover:bg-gray-100 transition hover:px-3 hover:py-2 hover:rounded-md'
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <Newsletter />
    </>
  );
}
