import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Services from "./Pages/Services";
// import Startups from "./pages/Startups";
import Contact from "./Pages/Contact";
import ScrollToTop from "./components/ScrollToTop";
import BlogList from "./Pages/Blog/BlogList";
import GalleryPage from "./Pages/Gallery/GalleryPage";
import PostDetail from "./Pages/Blog/PostDetails";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop/>
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          {/* <Route path="/startups" element={<Startups />} /> */}
          <Route path="/contact" element={<Contact />} />
          {/* Blog routes */}
          <Route path="/blog" element={<BlogList />} />
          <Route path="/post/:slug" element={<PostDetail />} />

          {/* Gallery route */}
          <Route path="/gallery" element={<GalleryPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
