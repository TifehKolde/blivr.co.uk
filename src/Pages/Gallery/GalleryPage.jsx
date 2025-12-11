import React from "react";
import { Helmet} from "react-helmet-async";
import Gallery from "../../components/Gallery/Gallery";
 // or rename it to Gallery.jsx
 import aboutImg from "../../assets/about.webp"; 
export default function GalleryPage() {
  return (
    <>
      {/* ✅ SEO */}
            <Helmet>
                <title>Our Gallery || Blivr Ltd | Creative Multimedia & Media Communications Agency UK</title>
                <meta
                  name="description"
                  content="Learn about Blivr Ltd — a dynamic multimedia and communications agency in Kettering, UK. We specialize in design, video, photography, branding, and digital storytelling."
                />
                <meta name="keywords" content="Blivr Ltd, multimedia agency, UK media company, video production, branding, photography, digital marketing" />
                <meta property="og:title" content="About Blivr Ltd | Creative Multimedia Agency UK" />
                <meta
                  property="og:description"
                  content="Discover Blivr Ltd’s mission and vision — empowering brands through creativity, innovation, and professionalism."
                />
                <meta property="og:image" content={aboutImg} />
                <meta property="og:url" content="https://blivr.co.uk/about" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://blivr.co.uk/about" />
              </Helmet>

    <div className="min-h-screen ">
      <Gallery />
    </div>
    </>
  );
}
