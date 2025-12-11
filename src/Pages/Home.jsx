import About from "../components/AboutSection";
import BlogSection from "../components/Blog/BlogSection";
import CTASection from "../components/CTA";
import GallerySection from "../components/Gallery/GallerySection";
import Hero from "../components/Hero";
import Service from "../components/ServiceSection";
import StartupsSection from "../components/Startup";
import WhyChooseUs from "../components/Whychoose";
import { Helmet } from "react-helmet-async";
import  posts  from "../data";



export default function Home() {

  return (
    <div>
       {/* ✅ SEO Metadata */}
       <Helmet>
        <title>Blivr Ltd | Creative Multimedia & Media Communications Agency UK</title>
        <meta
          name="description"
          content="Blivr Ltd is a UK-based multimedia and media communications agency offering branding, design, photography, video production, and digital marketing solutions for businesses and creators."
        />
        <meta
          name="keywords"
          content="Blivr Ltd, multimedia agency UK, creative agency, branding, digital marketing, photography, video production, media company"
        />
        <meta property="og:title" content="Blivr Ltd | Multimedia & Media Communications Agency" />
        <meta
          property="og:description"
          content="We bring brands to life through creative multimedia solutions — from branding to film production, digital design, and storytelling."
        />
        <meta property="og:image" content="https://blivr.co.uk/preview-image.jpg" />
        <meta property="og:url" content="https://blivr.co.uk/" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://blivr.co.uk/" />
      </Helmet>

      
      <Hero />
     <About />
     <Service/>
     <GallerySection/>
     <StartupsSection/>
     <BlogSection  posts={posts} />
     <WhyChooseUs/>
     <CTASection/>
    </div>
  );
}
