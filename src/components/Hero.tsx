import { useEffect, useRef } from 'react';
import './Hero.css';

interface HeroProps {
  onNavigate: (id: string) => void;
}

function Hero({ onNavigate }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = heroRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero" ref={heroRef}>
      <div className="hero-content">
        <div className="hero-badge animate-on-scroll">
          <span className="badge-dot"></span>
          <span>AI 智能解决方案提供商</span>
        </div>
        
        <h1 className="hero-title animate-on-scroll">
          <span className="gradient-text">灵析智能</span>
          <br />
          <span className="subtitle">赋能企业智能化转型</span>
        </h1>
        
        <p className="hero-description animate-on-scroll">
          专注于人工智能技术研发与应用，为企业提供定制化 AI 解决方案，
          <br />
          助力数字化转型，释放数据价值
        </p>
        
        <div className="hero-buttons animate-on-scroll">
          <button 
            className="btn btn-primary"
            onClick={() => onNavigate('services')}
          >
            了解我们的服务
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => onNavigate('contact')}
          >
            联系我们
          </button>
        </div>

        <div className="hero-stats animate-on-scroll">
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">企业客户</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">100+</span>
            <span className="stat-label">AI 项目</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">99%</span>
            <span className="stat-label">客户满意度</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="ai-core">
          <div className="core-ring ring-1"></div>
          <div className="core-ring ring-2"></div>
          <div className="core-ring ring-3"></div>
          <div className="core-center">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M32 8L56 20V44L32 56L8 44V20L32 8Z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M32 24L44 30V42L32 48L20 42V30L32 24Z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <circle cx="32" cy="36" r="4" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <div className="floating-elements">
          <div className="float-item item-1">AI</div>
          <div className="float-item item-2">ML</div>
          <div className="float-item item-3">NLP</div>
          <div className="float-item item-4">Data</div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>向下滚动</span>
      </div>
    </div>
  );
}

export default Hero;
