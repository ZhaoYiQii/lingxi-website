import { useEffect, useRef } from 'react';
import './About.css';

const features = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M24 4v8M24 36v8M4 24h8M36 24h8"/>
        <circle cx="24" cy="24" r="8"/>
      </svg>
    ),
    title: '人工智能',
    description: '深度学习、机器学习、自然语言处理等前沿AI技术的研发与应用',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 36V12a4 4 0 014-4h16a4 4 0 014 4v24"/>
        <path d="M8 36h32"/>
        <rect x="18" y="20" width="12" height="16" rx="2"/>
      </svg>
    ),
    title: '软件开发',
    description: '定制化软件解决方案，从企业级应用到移动端产品的全栈开发',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 38V10a4 4 0 014-4h12a4 4 0 014 4v28"/>
        <rect x="20" y="14" width="8" height="6" rx="1"/>
        <rect x="20" y="24" width="8" height="6" rx="1"/>
      </svg>
    ),
    title: '数据智能',
    description: '大数据分析、商业智能、数据可视化，挖掘数据背后的价值',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M24 4l20 10v20L24 44 4 34V14l20-10z"/>
        <path d="M24 24l20-10"/>
        <path d="M24 24v20"/>
        <path d="M24 24L4 14"/>
      </svg>
    ),
    title: '技术咨询',
    description: '数字化转型战略咨询，AI技术路线规划，帮助企业把握技术趋势',
  },
];

function About() {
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
    <div className="about" ref={sectionRef}>
      <div className="about-container">
        <div className="about-header animate-on-scroll">
          <span className="section-tag">关于我们</span>
          <h2 className="section-title">
            让 AI 技术<br />
            <span className="gradient-text">真正服务于业务</span>
          </h2>
          <p className="section-subtitle">
            灵析智能成立于2020年，是一家专注于人工智能技术研发与应用的创新型企业。
            我们致力于将前沿AI技术转化为实际的业务价值，帮助企业实现智能化转型升级。
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="feature-card animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="about-values animate-on-scroll">
          <div className="value-item">
            <span className="value-number">01</span>
            <div className="value-content">
              <h4>创新驱动</h4>
              <p>持续投入研发，保持技术领先</p>
            </div>
          </div>
          <div className="value-item">
            <span className="value-number">02</span>
            <div className="value-content">
              <h4>客户至上</h4>
              <p>深入理解需求，交付卓越成果</p>
            </div>
          </div>
          <div className="value-item">
            <span className="value-number">03</span>
            <div className="value-content">
              <h4>开放协作</h4>
              <p>与客户并肩，共创智能未来</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
