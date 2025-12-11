// generate-sitemap.js
import fs from "fs";
import path from "path";

const baseUrl = "https://blivr.co.uk"; // 🔹 Replace with your real domain

// 🔹 Your React routes (from App.jsx)
const routes = [
  "/",
  "/about",
  "/services",
  "/contact",
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset 
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routes
    .map((route) => {
      return `
    <url>
      <loc>${baseUrl}${route}</loc>
      <lastmod>${new Date().toISOString()}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>${route === "/" ? "1.0" : "0.8"}</priority>
    </url>`;
    })
    .join("")}
</urlset>`;

fs.writeFileSync(path.resolve("public", "sitemap.xml"), sitemap);
console.log("✅ sitemap.xml generated successfully!");
