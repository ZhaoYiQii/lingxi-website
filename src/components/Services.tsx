import { useEffect, useRef } from 'react';
import './Services.css';

const services = [
  {
    id: '01',
    title: 'AI 解决方案',
    subtitle: 'Artificial Intelligence',
    description: '基于深度学习和机器学习的智能解决方案，涵盖计算机视觉、自然语言处理、语音识别等领域。我们帮助企业构建智能客服、智能质检、内容生成等AI应用。',
    features: ['智能客服系统', '图像识别与分析', '文本生成与处理', '预测性分析'],
    color: 'cyan',
  },
  {
    id: '02',
    title: '企业软件开发',
    subtitle: 'Enterprise Software',
    description: '从需求分析到产品交付的全流程软件开发服务。采用敏捷开发方法，确保高质量、高效率的项目交付，满足企业数字化转型的各种需求。',
    features: ['企业管理系统', '移动应用开发', '微服务架构', '云原生应用'],
    color: 'purple',
  },
  {
    id: '03',
    title: 'AI 咨询培训',
    subtitle: 'AI Consulting',
    description: '为企业提供AI战略规划、技术选型、团队培训等全方位咨询服务。帮助客户理解AI技术的应用场景，制定切实可行的智能化转型路线图。',
    features: ['AI 战略咨询', '技术架构设计', '团队能力建设', '技术培训课程'],
    color: 'green',
  },
];

function Services() {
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
    <div className="services" ref={sectionRef}>
      <div className="services-container">
        <div className="services-header animate-on-scroll">
          <span className="section-tag">服务</span>
          <h2 className="section-title">
            我们的专业<br />
            <span className="gradient-text">服务能力</span>
          </h2>
          <p className="section-subtitle">
            从战略咨询到技术落地，提供端到端的 AI 解决方案
          </p>
        </div>

        <div className="services-list">
          {services.map((service, index) => (
            <div 
              key={service.id}
              className={`service-card animate-on-scroll service-${service.color}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="service-number">{service.id}</div>
              <div className="service-content">
                <div className="service-header">
                  <span className="service-subtitle">{service.subtitle}</span>
                  <h3 className="service-title">{service.title}</h3>
                </div>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  {service.features.map((feature) => (
                    <span key={feature} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              <div className="service-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
