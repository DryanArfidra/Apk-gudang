
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { TestimonialsPage } from './pages/Testimonials';
import { Stock } from './pages/Stock';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/testimoni" element={<TestimonialsPage />} />
        <Route path="/stock" element={<Stock />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
