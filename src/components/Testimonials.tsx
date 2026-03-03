import { useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    content: '灵析智能的AI解决方案帮助我们将客服响应时间缩短了60%，客户满意度显著提升。团队专业、响应迅速，是值得信赖的合作伙伴。',
    author: '王建国',
    role: '技术总监',
    company: '某大型电商平台',
    rating: 5,
  },
  {
    id: 2,
    content: '从需求分析到系统上线，整个合作过程非常顺畅。他们不仅提供了技术方案，还给了我们很多业务优化建议，真正做到了技术赋能业务。',
    author: '李雪梅',
    role: '运营副总裁',
    company: '某金融科技公司',
    rating: 5,
  },
  {
    id: 3,
    content: '智能化改造后，我们的数据处理效率提升了3倍。灵析智能的团队技术实力强，项目交付准时，后续维护也很到位。',
    author: '张明辉',
    role: 'CEO',
    company: '某制造业企业',
    rating: 5,
  },
];

function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="testimonials" ref={sectionRef}>
      <div className="testimonials-container">
        <div className="testimonials-header animate-on-scroll">
          <span className="section-tag">客户评价</span>
          <h2 className="section-title">
            来自客户的<br />
            <span className="gradient-text">真实反馈</span>
          </h2>
          <p className="section-subtitle">
            我们的价值，来自客户的认可
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div 
              key={item.id}
              className="testimonial-card animate-on-scroll"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="testimonial-rating">
                {[...Array(item.rating)].map((_, i) => (
                  <svg key={i} className="star" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              
              <blockquote className="testimonial-content">
                "{item.content}"
              </blockquote>
              
              <div className="testimonial-author">
                <div className="author-avatar">
                  {item.author[0]}
                </div>
                <div className="author-info">
                  <span className="author-name">{item.author}</span>
                  <span className="author-role">{item.role}</span>
                  <span className="author-company">{item.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
