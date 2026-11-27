import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo-GdqARQRt.png';
import './Navbar.css';
export default function Navbar(){
  const [menuOpen,setMenuOpen]=useState(false);const [searchOpen,setSearchOpen]=useState(false);const [query,setQuery]=useState('');const navigate=useNavigate();
  function submitSearch(e){e.preventDefault();navigate(`/blog?q=${encodeURIComponent(query)}`);setSearchOpen(false);setMenuOpen(false)}
  return <nav className="navbar navbar-dark navbar-expand-lg adasa-navbar"><div className="container-fluid px-4 px-lg-5">
    <Link to="/" className="navbar-brand adasa-logo d-flex align-items-center gap-3"><div className="logo-icon"><img src={logo} alt="عدسة" className="logo-image"/></div><div><h5 className="logo-title mb-0">عدسة</h5><small className="logo-subtitle">عالم التصوير الفوتوغرافي</small></div></Link>
    <button className="navbar-toggler border-0 shadow-none" type="button" onClick={()=>setMenuOpen(!menuOpen)} aria-label="فتح القائمة"><span className="navbar-toggler-icon"/></button>
    <div className={`navbar-collapse ${menuOpen?'show':''}`}><ul className="navbar-nav mx-auto adasa-nav-links"><li className="nav-item"><NavLink end to="/" className={({isActive})=>`nav-link ${isActive?'active-link':''}`} onClick={()=>setMenuOpen(false)}>الرئيسية</NavLink></li><li className="nav-item"><NavLink to="/blog" className={({isActive})=>`nav-link ${isActive?'active-link':''}`} onClick={()=>setMenuOpen(false)}>المدونة</NavLink></li><li className="nav-item"><NavLink to="/about" className={({isActive})=>`nav-link ${isActive?'active-link':''}`} onClick={()=>setMenuOpen(false)}>من نحن</NavLink></li></ul>
    <div className="navbar-actions d-flex align-items-center gap-3"><button className="search-btn" aria-label="بحث" onClick={()=>setSearchOpen(!searchOpen)}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg></button><Link to="/blog" className="btn read-btn" onClick={()=>setMenuOpen(false)}>ابدأ القراءة</Link></div></div>
  </div>{searchOpen&&<form className="navbar-search-panel" onSubmit={submitSearch}><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث في المقالات..."/><button type="submit">بحث</button><button type="button" onClick={()=>setSearchOpen(false)}>×</button></form>}</nav>
}
