import { useEffect, useRef } from 'react';
import './Team.css';

const teamMembers = [
  {
    name: '赵轶骐',
    role: '创始人 & CEO',
    bio: '前华为AI岗位资深专家，10年人工智能研发经验，专注企业智能化转型解决方案',
    image: '👨‍💼',
  },
  {
    name: '林墨轩',
    role: '技术合伙人',
    bio: '分布式系统架构专家，曾主导多个大型AI平台技术架构设计，深耕云计算与边缘计算领域',
    image: '👨‍💻',
  },
  {
    name: '苏晚晴',
    role: '产品合伙人',
    bio: '企业级SaaS产品资深专家，8年B端产品设计经验，擅长将复杂技术转化为易用产品',
    image: '👩‍🎨',
  },
  {
    name: '顾言初',
    role: '首席科学家',
    bio: '机器学习算法专家，专注计算机视觉与自然语言处理研究，多项核心技术专利持有者',
    image: '👨‍🔬',
  },
];

function Team() {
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
    <div className="team" ref={sectionRef}>
      <div className="team-container">
        <div className="team-header animate-on-scroll">
          <span className="section-tag">团队</span>
          <h2 className="section-title">
            认识我们的<br />
            <span className="gradient-text">核心团队</span>
          </h2>
          <p className="section-subtitle">
            由来自顶级科技公司和研究机构的专家组成，
            拥有丰富的AI研发和产品落地经验
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div 
              key={member.name}
              className="team-card animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="team-avatar">
                <span className="avatar-emoji">{member.image}</span>
                <div className="avatar-ring"></div>
              </div>
              <h3 className="team-name">{member.name}</h3>
              <span className="team-role">{member.role}</span>
              <p className="team-bio">{member.bio}</p>
              <div className="team-social">
                <button className="social-btn" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </button>
                <button className="social-btn" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="team-stats animate-on-scroll">
          <div className="stat-row">
            <div className="stat-box">
              <span className="stat-value">80+</span>
              <span className="stat-label">专业团队</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">60%</span>
              <span className="stat-label">硕士及以上</span>
            </div>
            <div className="stat-box">
              <span className="stat-value">200+</span>
              <span className="stat-label">专利成果</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
