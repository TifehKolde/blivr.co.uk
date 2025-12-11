import { Link } from "react-router-dom";

export default function Sidebar({ relatedPosts, posts }) {
  // Example recent comments
  const comments = [
    { name: "Aisha Bello", text: "Loved this post!" },
    { name: "Daniel O.", text: "Very informative." },
    { name: "Nneka Films", text: "Can't wait for your next article." },
    { name: "Tunde Visuals", text: "Amazing insights, thanks!" },
  ];

  return (
    <aside className="space-y-10 lg:col-span-1">
  <div className="lg:sticky lg:top-28">
    {/* Related Posts */}
    <div>
      <h3 className="text-xl font-semibold mb-4 text-gray-900">Related Posts</h3>
      <div className="space-y-5">
        {relatedPosts.map((related) => (
          <Link
            key={related.id}
            to={`/post/${related.slug}`}
            className="flex items-start gap-3 group"
          >
            <img
              src={related.image}
              alt={related.title}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div>
              <p className="text-gray-900 font-medium group-hover:text-black line-clamp-2">
                {related.title}
              </p>
              <p className="text-xs text-gray-500">{related.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>

    {/* Categories */}
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-3 text-gray-900">Categories</h3>
      <div className="flex flex-wrap gap-2">
        {[...new Set(posts.map((p) => p.category))].map((cat) => (
          <span
            key={cat}
            className="px-3 py-1 bg-gray-200 text-gray-800 text-sm rounded-full"
          >
            {cat}
          </span>
        ))}
      </div>
    </div>

    {/* Recent Comments */}
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-3 text-gray-900">Recent Comments</h3>
      <ul className="space-y-3">
        {/* Example static comments */}
        {[
          { name: "Aisha Bello", text: "Loved this post!" },
          { name: "Daniel O.", text: "Very informative." },
          { name: "Nneka Films", text: "Can't wait for your next article." },
        ].map((c, i) => (
          <li key={i} className="border-b pb-2 border-gray-300">
            <p className="text-gray-800 font-medium">{c.name}</p>
            <p className="text-gray-500 text-sm">{c.text}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
</aside>

  );
}
