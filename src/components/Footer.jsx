import { Link } from 'react-router-dom';
import logo from '../assets/logo-GdqARQRt.png';
import './Footer.css';

export default function Footer() {
  return <footer className="adasa-footer" dir="rtl">
    <div className="footer-main">
      <div className="footer-brand">
        <div className="footer-logo"><img src={logo} alt="عدسة"/><div><strong>عدسة</strong><span>عالم التصوير الفوتوغرافي</span></div></div>
        <p>مساحتك لاكتشاف فن التصوير، وتعلم التقنيات، ومشاركة الشغف بالصورة.</p>
      </div>
      <div><h3>روابط سريعة</h3><Link to="/">الرئيسية</Link><Link to="/blog">المدونة</Link><Link to="/about">من نحن</Link></div>
      <div><h3>استكشف</h3><Link to="/blog?category=إضاءة">الإضاءة</Link><Link to="/blog?category=بورتريه">البورتريه</Link><Link to="/blog?category=معدات">المعدات</Link></div>
      <div><h3>ابقَ على اطلاع</h3><p>اكتشف أحدث المقالات والنصائح في عالم التصوير.</p><Link className="footer-cta" to="/blog">تصفح المقالات ←</Link></div>
    </div>
    <div className="footer-bottom"><span>© 2026 عدسة. جميع الحقوق محفوظة.</span><span>صُنع بشغف لعشاق التصوير</span></div>
  </footer>;
}
