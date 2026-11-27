import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogs, categories } from '../data/blogs';
import './Pages.css';

function BlogCard({ blog, view }) {
  return <article className={`blog-card ${view === 'list' ? 'blog-card-list' : ''}`}>
    <Link to={`/blog/${blog.slug}`} className="blog-card-image"><img src={blog.image} alt={blog.title}/><span>{blog.category}</span></Link>
    <div className="blog-card-body">
      <div className="blog-card-meta"><span>◷ {blog.readingTime}</span><i>•</i><span>{blog.date}</span></div>
      <Link to={`/blog/${blog.slug}`} className="blog-card-title">{blog.title}</Link>
      <p>{blog.description}</p>
      <div className="blog-card-footer"><div className="blog-card-author"><img src={blog.authorImage} alt={blog.authorName}/><div><strong>{blog.authorName}</strong><span>{blog.authorRole}</span></div></div><Link to={`/blog/${blog.slug}`} className="blog-card-arrow" aria-label={`اقرأ ${blog.title}`}>←</Link></div>
    </div>
  </article>;
}

export default function BlogPage() {
  const [params,setParams] = useSearchParams();
  const [search,setSearch] = useState(params.get('q') || '');
  const [view,setView] = useState('grid');
  const [page,setPage] = useState(1);
  const selected = params.get('category') || 'جميع المقالات';
  const filtered = useMemo(() => blogs.filter(blog => (selected === 'جميع المقالات' || blog.category === selected) && `${blog.title} ${blog.description} ${blog.authorName}`.toLowerCase().includes(search.toLowerCase().trim())),[selected,search]);
  const perPage = 9;
  const pages = Math.max(1,Math.ceil(filtered.length/perPage));
  const currentPage = Math.min(page,pages);
  const shown = filtered.slice((currentPage-1)*perPage,currentPage*perPage);
  function chooseCategory(value){setParams(value === 'جميع المقالات' ? {} : {category:value});setPage(1)}
  return <main className="blog-page" dir="rtl">
    <section className="blog-hero"><span className="page-kicker">▣ • مدونتنا</span><h1>استكشف <em>مقالاتنا</em></h1><p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p></section>
    <section className="blog-tools">
      <div className="category-filters">{['جميع المقالات',...categories].map(item=><button key={item} className={selected===item?'selected':''} onClick={()=>chooseCategory(item)}>{item}</button>)}</div>
      <label className="blog-search"><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}} placeholder="ابحث في المقالات..."/><span>⌕</span></label>
    </section>
    <section className="blog-results">
      <div className="results-top"><span>عرض <strong>{filtered.length}</strong> مقالات</span><div className="view-switch"><button className={view==='list'?'active':''} onClick={()=>setView('list')} aria-label="عرض القائمة">☰</button><button className={view==='grid'?'active':''} onClick={()=>setView('grid')} aria-label="عرض الشبكة">▦</button></div></div>
      {shown.length ? <div className={`blog-grid ${view==='list'?'list-view':''}`}>{shown.map(blog=><BlogCard key={blog.id} blog={blog} view={view}/>)}</div> : <div className="empty-results"><span>⌕</span><h2>لا توجد مقالات مطابقة</h2><p>جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.</p><button onClick={()=>{setSearch('');chooseCategory('جميع المقالات')}}>عرض كل المقالات</button></div>}
      {pages>1 && <div className="pagination"> <button disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>السابق</button>{Array.from({length:pages},(_,i)=><button key={i} className={currentPage===i+1?'active':''} onClick={()=>setPage(i+1)}>{i+1}</button>)}<button disabled={currentPage===pages} onClick={()=>setPage(currentPage+1)}>التالي</button></div>}
    </section>
  </main>;
}
