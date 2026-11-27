import { Link } from 'react-router-dom';
import FeaturedBlogs from '../FeaturedBlogs/FeaturedBlogs';
import Categories from '../Categories/Categories';
import LatestBlogs from '../LatestBlogs/LatestBlogs';
import { blogs } from '../data/blogs';
import './Home.css';

export default function Home() {
  return <main dir="rtl">
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-badge"><span className="badge-dot"></span>مرحباً بك في عدسة<span className="badge-dot"></span></div>
        <h1 className="hero-title">اكتشف <span>فن</span><br/>التصوير الفوتوغرافي</h1>
        <p className="hero-description">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في<br className="desktop-break"/> التصوير.</p>
        <div className="hero-buttons"><Link to="/blog" className="hero-btn primary-btn">استكشف المقالات <span>←</span></Link><Link to="/about" className="hero-btn secondary-btn"><span>ⓘ</span> اعرف المزيد</Link></div>
        <div className="hero-stats">
          <div className="stat-card"><span>✎</span><h3>6</h3><p>كاتب</p></div>
          <div className="stat-card"><span>▰</span><h3>4</h3><p>تصنيفات</p></div>
          <div className="stat-card"><span>♟</span><h3>10K+</h3><p>قارئ</p></div>
          <div className="stat-card"><span>▤</span><h3>50+</h3><p>مقالة</p></div>
        </div>
      </div>
    </section>
    <FeaturedBlogs blogs={blogs}/><Categories/><LatestBlogs blogs={blogs}/>
  </main>;
}
