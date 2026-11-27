import { Link } from 'react-router-dom';
import './LatestBlogs.css';
export default function LatestBlogs({ blogs = [] }) {
  return <section className="latest-blogs"><div className="latest-container"><div className="latest-header"><div><span className="latest-label">● ● الحديث</span><h2>أحدث المقالات</h2><p>محتوى جديد طازج من المطبعة</p></div><Link to="/blog" className="all-blogs">عرض جميع المقالات ←</Link></div>
    <div className="latest-grid">{blogs.slice(3,6).map(blog=><article className="latest-card" key={blog.id}><Link to={`/blog/${blog.slug}`} className="latest-image"><img src={blog.image} alt={blog.title}/><span className="latest-category">{blog.category}</span></Link><div className="latest-content"><div className="latest-meta"><span>◷ {blog.readingTime}</span><span>•</span><span>{blog.date}</span></div><h3>{blog.title}</h3><p className="latest-description">{blog.description}</p><div className="latest-footer"><div className="latest-author"><img src={blog.authorImage} alt={blog.authorName}/><div><h4>{blog.authorName}</h4><span>{blog.authorRole}</span></div></div><Link to={`/blog/${blog.slug}`} className="latest-arrow">←</Link></div></div></article>)}</div>
  </div></section>;
}
