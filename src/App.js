import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Blogs from './pages/blogs';
import Portfolio from './pages/Portfolio';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import { MouseTrail } from './components/mouse-trail';
import Loader from './components/loader';
import ScrollToTop from './components/ScrollToTop';
import DesktopOnlyPrompt from './components/DesktopOnlyPrompt';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <DesktopOnlyPrompt />
      <div className="App min-h-screen flex flex-col">
        <Navigation />
        <MouseTrail />
        <Loader />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:id" element={<ProjectDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blogs" element={<Blogs />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
