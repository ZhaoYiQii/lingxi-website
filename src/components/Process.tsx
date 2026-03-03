import { useEffect, useRef } from 'react';
import './Process.css';

const steps = [
  {
    id: '01',
    title: '需求沟通',
    description: '深入了解您的业务场景和技术需求，分析痛点与目标',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="24" cy="18" r="8"/>
        <path d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16"/>
      </svg>
    ),
  },
  {
    id: '02',
    title: '方案设计',
    description: '根据需求制定技术方案，提供详细的实施计划和报价',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 8h24v32H12z"/>
        <path d="M18 16h12M18 24h12M18 32h8"/>
      </svg>
    ),
  },
  {
    id: '03',
    title: '开发实施',
    description: '敏捷开发，定期汇报进度，确保项目按时高质量交付',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M8 24l10 10 22-22"/>
        <circle cx="24" cy="24" r="20"/>
      </svg>
    ),
  },
  {
    id: '04',
    title: '交付运维',
    description: '系统上线后提供持续的技术支持和优化服务',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="24" cy="24" r="6"/>
        <path d="M24 4v6M24 38v6M4 24h6M38 24h6"/>
        <path d="M9.86 9.86l4.24 4.24M33.9 33.9l4.24 4.24M9.86 38.14l4.24-4.24M33.9 14.1l4.24-4.24"/>
      </svg>
    ),
  },
];

function Process() {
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
    <div className="process" ref={sectionRef}>
      <div className="process-container">
        <div className="process-header animate-on-scroll">
          <span className="section-tag">服务流程</span>
          <h2 className="section-title">
            专业规范的服务<br />
            <span className="gradient-text">交付流程</span>
          </h2>
          <p className="section-subtitle">
            从需求沟通到项目交付，每一步都严谨规范，确保项目成功
          </p>
        </div>

        <div className="process-timeline">
          {steps.map((step, index) => (
            <div 
              key={step.id}
              className="process-step animate-on-scroll"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="step-connector"></div>
              <div className="step-number">{step.id}</div>
              <div className="step-icon">{step.icon}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Process;
