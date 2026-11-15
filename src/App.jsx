import { Routes, Route} from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import BlogPostPage from './pages/BlogPostsPage';
import IndividualPostPage from './pages/IndividualPostPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return(
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<BlogPostPage />} />
          <Route path="/posts" element={<BlogPostPage />} />
          <Route path="/posts/:id" element={<IndividualPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}


