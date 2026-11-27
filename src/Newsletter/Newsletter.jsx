import { useState } from 'react';
import './Newsletter.css';
import avatarOne from '../assets/photo-1500648767791-00dcc994a43e.jpg';
import avatarTwo from '../assets/photo-1506794778202-cad84cf45f1d.jpg';
import avatarThree from '../assets/photo-1507003211169-0a1dd7228f2d.jpg';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  }

  return (
    <section className="newsletter-section" dir="rtl">
      <div className="newsletter-card">
        <div className="newsletter-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
            <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2>اشترك في <span>نشرتنا الإخبارية</span></h2>
        <p className="newsletter-description">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="أدخل بريدك الإلكتروني"
            aria-label="البريد الإلكتروني"
            required
          />
          <button type="submit">اشترك الآن</button>
        </form>
        {subscribed && <p className="newsletter-success" role="status">تم تسجيل اشتراكك بنجاح!</p>}
        <div className="newsletter-trust">
          <div className="newsletter-avatars" aria-hidden="true">
            <img src={avatarOne} alt="" />
            <img src={avatarTwo} alt="" />
            <img src={avatarThree} alt="" />
          </div>
          <span>انضم لـ <strong>+10,000</strong> مصور</span>
          <i></i>
          <span>بدون إزعاج</span>
          <i></i>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}
