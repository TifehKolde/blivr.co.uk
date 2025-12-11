import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Predefined background/text color combinations
const tagStyles = [
  { bg: "bg-[#F0F9FF]", text: "text-[#026AA2]" },
  { bg: "bg-[#FDF2FA]", text: "text-[#C11574]" },
  { bg: "bg-[#FFF1F3]", text: "text-[#C01048]" },
  { bg: "bg-[#ECFDF3]", text: "text-[#027A48]" },
  { bg: "bg-pink-100", text: "text-pink-800" },
  { bg: "bg-red-100", text: "text-red-800" },
  { bg: "bg-indigo-100", text: "text-indigo-800" },
  { bg: "bg-orange-100", text: "text-orange-800" },
];

function PostCardsGrid({ posts }) {
  // Helper function to pick a random style
  const getRandomStyle = () => {
    return tagStyles[Math.floor(Math.random() * tagStyles.length)];
  };

  // Sort posts by date (descending) - latest first
  const sortedPosts = [...posts].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {sortedPosts.map((post) => (
        <div key={post.id} className="overflow-hidden  transition">
          {/* Thumbnail */}
          <Link to={`/post/${post.slug}`}>
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
          </Link>

          {/* Card Content */}
          <div className="pt-4 px-2">
            {/* Admin and Date */}
            <div className="flex items-center text-sm text-navy mb-2 space-x-2">
              <span>{post.admin}</span>
              <span className="mx-2 w-2 h-2 bg-navy rounded-full"></span>
              <span>{post.date}</span>
            </div>

            {/* Title with Arrow */}
            <Link
              to={`/post/${post.slug}`}
              className="flex items-center justify-between"
            >
              <h4 className="text-lg font-semibold text-gray-900">
                {post.title}
              </h4>
              <ArrowUpRight className="text-[#000000] ml-2" size={32} />
            </Link>

            {/* Excerpt */}
            <p className="mt-2 text-gray-600 text-sm">{post.excerpt}</p>

            {/* Tags */}
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => {
                const style = getRandomStyle();
                return (
                  <span
                    key={tag}
                    className={`${style.bg} ${style.text} text-sm font-medium px-3 py-1 rounded-full`}
                  >
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostCardsGrid;
