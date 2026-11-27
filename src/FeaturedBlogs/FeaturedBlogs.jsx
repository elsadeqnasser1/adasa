import { Link } from 'react-router-dom';
import './FeaturedBlogs.css';

export default function FeaturedBlogs({blogs=[]}) {
  return <section className="featured-section" dir="rtl"><div className="featured-container">
    <div className="featured-heading d-flex justify-content-between align-items-end mb-5"><div><span className="section-label">● ● مميز</span><h2>مقالات مختارة</h2><p>محتوى منتقى لبدء رحلة تعلمك</p></div><Link to="/blog" className="show-all">عرض الكل ←</Link></div>
    <div className="d-flex flex-column gap-4">{blogs.filter(blog=>blog.featured).slice(0,3).map(blog=><article className="featured-card row g-0" key={blog.id}><div className="featured-image col-md-6"><img src={blog.image} alt={blog.title}/><span className="featured-badge">★ مميز</span></div><div className="featured-content col-md-6"><div className="d-flex align-items-center gap-3 mb-3"><span className="category-badge">{blog.category}</span><span className="reading-time">◷ {blog.readingTime} للقراءة</span></div><h3>{blog.title}</h3><p>{blog.description}</p><div className="featured-footer"><div className="author-info"><img src={blog.authorImage} alt={blog.authorName}/><div><h6>{blog.authorName}</h6><span>{blog.date}</span></div></div><Link to={`/blog/${blog.slug}`} className="read-blog">اقرأ المقال ←</Link></div></div></article>)}</div>
  </div></section>;
}
