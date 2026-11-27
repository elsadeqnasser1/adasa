import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogs } from '../data/blogs';
import './Pages.css';

export default function BlogDetails(){
  const {id} = useParams();
  const blog = blogs.find(item=>item.slug===id || item.id===id);
  useEffect(()=>{window.scrollTo(0,0)},[id]);
  if(!blog) return <main className="not-found" dir="rtl"><h1>المقال غير موجود</h1><Link to="/blog">العودة إلى المقالات</Link></main>;
  const sections=['البعد البؤري','فتحة العدسة','عدسة الـ 50mm','العدسات الزوم مقابل الثابتة','العدسات حسب التخصص','الخلاصة'];
  return <main className="details-page" dir="rtl">
    <section className="details-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.88)),url(${blog.image})`}}><div className="details-hero-inner"><div className="details-breadcrumb"><Link to="/">الرئيسية</Link><span>/</span><Link to="/blog">المدونة</Link><span>/</span><span>{blog.category}</span></div><span className="details-category">{blog.category}</span><h1>{blog.title}</h1><p>{blog.description}</p><div className="details-author"><img src={blog.authorImage} alt={blog.authorName}/><div><strong>{blog.authorName}</strong><span>{blog.authorRole}</span></div><i>•</i><span>{blog.date}</span><i>•</i><span>◷ {blog.readingTime}</span></div></div></section>
    <div className="details-layout"><aside className="article-toc"><h3><span>☷</span> محتويات المقال</h3>{sections.map((section,index)=><a key={section} href={`#section-${index+1}`}><b>{index+1}</b>{section}</a>)}</aside><article className="article-content"><blockquote>"{blog.description}"</blockquote><p>{blog.content[0]}</p>{sections.map((section,index)=><section id={`section-${index+1}`} key={section}><h2><span>📷</span>{section}</h2><p>{blog.content[index%blog.content.length]}</p><p>{index===0?'تذكر أن فهم الأساسيات يمنحك حرية أكبر في اتخاذ القرار المناسب لكل مشهد.':'جرّب هذه النصائح في أكثر من موقف، وقارن النتائج لتكتشف الأسلوب الذي يناسبك.'}</p></section>)}<div className="article-end"><span>هل استمتعت بالمقال؟</span><p>اكتشف المزيد من الدروس والنصائح في مدونة عدسة.</p><Link to="/blog">استكشف باقي المقالات ←</Link></div></article></div>
    <section className="related-blogs"><div className="related-heading"><span>قد يعجبك أيضاً</span><h2>مقالات ذات صلة</h2></div><div className="related-grid">{blogs.filter(item=>item.category===blog.category && item.id!==blog.id).slice(0,3).map(item=><Link key={item.id} to={`/blog/${item.slug}`}><img src={item.image} alt={item.title}/><span>{item.category}</span><h3>{item.title}</h3></Link>)}</div></section>
  </main>;
}
