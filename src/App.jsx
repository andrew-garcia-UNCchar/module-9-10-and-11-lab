import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import { Routes, Route, Navigate} from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import BlogPostPage from './pages/BlogPostsPage';
import IndividualPostPage from './pages/IndividualPostPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';

export default function App() {
  const { user } = useContext(AuthContext);

  return(
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/posts/" element={user ? <BlogPostPage /> : <Navigate to="/login" replace />} />

          <Route path="/posts/:id" element={<IndividualPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}


