import { Routes, Route } from 'react-router-dom';
import Navbar from './Navbar/Navbar';
import Home from './Home/Home';
import BlogPage from './pages/BlogPage';
import BlogDetails from './pages/BlogDetails';
import About from './pages/About';
import Footer from './components/Footer';
import Newsletter from './Newsletter/Newsletter';

function NotFound(){return <main className="not-found" dir="rtl"><h1>404</h1><p>عذراً، الصفحة التي تبحث عنها غير موجودة.</p><a href="/">العودة إلى الرئيسية</a></main>}

function App() {
  return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/blog" element={<BlogPage/>}/><Route path="/blog/:id" element={<BlogDetails/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<NotFound/>}/></Routes><Newsletter/><Footer/></>;
}
export default App;
