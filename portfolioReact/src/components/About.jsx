import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, GraduationCap, Award, BookOpen, ArrowRight, ArrowLeft, Code, Database, Wrench, Cpu, CheckCircle2, Layers } from "lucide-react";

function About() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const skillCategories = [
    {
      id: "languages",
      title: "Programming Languages",
      icon: <Code className="text-cyan" size={20} />,
      skills: ["Java", "JavaScript", "SQL", "C#"]
    },
    {
      id: "frontend",
      title: "Frontend Development",
      icon: <Cpu className="text-cyan" size={20} />,
      skills: ["React.js", "React Native", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"]
    },
    {
      id: "backend",
      title: "Backend Development",
      icon: <Layers className="text-purple" size={20} />,
      skills: ["Node.js", "Express.js", "JDBC", "ASP.NET Core Web API", "REST API", "JWT Auth", "Redux"]
    },
    {
      id: "databases",
      title: "Databases",
      icon: <Database className="text-emerald" size={20} />,
      skills: ["MySQL", "MongoDB", "PostgreSQL"]
    },
    {
      id: "tools",
      title: "Tools & IDEs",
      icon: <Wrench className="text-amber" size={20} />,
      skills: ["VS Code", "Eclipse IDE", "Android Studio", "Xcode", "Swagger", "Jira", "Postman", "Git", "GitHub"]
    },
    {
      id: "concepts",
      title: "Core Concepts",
      icon: <BookOpen className="text-purple" size={20} />,
      skills: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "SDLC", "Agile Methodology", "API Integration"]
    }
  ];

  const educationList = [
    {
      degree: "Bachelor of Technology - Computer Science & Engineering",
      institution: "CSMSS Chh. Shahu College of Engineering, Chhatrapati Sambhajinagar",
      period: "2022 – 2026",
      score: "6.78 CGPA",
      status: "Graduating 2026",
      badgeClass: "bg-cyan text-cyan border border-cyan"
    },
    {
      degree: "Higher Secondary Education – HSC (Science)",
      institution: "Deogiri College, Chhatrapati Sambhajinagar",
      period: "2020 – 2022",
      score: "86.00%",
      status: "Completed",
      badgeClass: "bg-emerald text-emerald border border-success"
    },
    {
      degree: "Secondary School Education – SSC",
      institution: "HPL High School Bidkin, Paithan",
      period: "2020",
      score: "89.00%",
      status: "Completed",
      badgeClass: "bg-purple text-purple border border-purple"
    }
  ];

  const certifications = [
    { title: "Programming in Java", issuer: "NPTEL (IIT Kharagpur)", type: "National Certification" },
    { title: "Database Management System", issuer: "NPTEL (IIT Kharagpur)", type: "National Certification" },
    { title: "Cloud Computing", issuer: "NPTEL (IIT Kharagpur)", type: "National Certification" },
    { title: "Full Stack Development", issuer: "Apna College", type: "Full Stack Mastery" }
  ];

  return (
    <div className="py-5">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill glass-card border-cyan mb-3">
            <User size={16} className="text-cyan" />
            <small className="gradient-text fw-bold text-uppercase tracking-wider">Professional Profile</small>
          </div>
          <h1 className="display-5 fw-extrabold text-white mb-3">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="lead text-light mx-auto" style={{ maxWidth: '700px', color: '#cbd5e1' }}>
            Passionate Full Stack & Mobile Developer dedicated to creating efficient, user-focused software solutions.
          </p>
        </div>

        {/* Intro Summary Card */}
        <div className="glass-card p-4 p-md-5 mb-5 relative overflow-hidden border-cyan">
          <h3 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
            <User className="text-cyan" size={24} />
            Summary & Background
          </h3>
          <p className="fs-5 mb-3" style={{ color: '#e2e8f0', lineHeight: '1.7' }}>
            Computer Science and Engineering graduate with hands-on experience in <strong className="text-cyan">Full Stack Development, Android & iOS Application Development, and API Integration</strong>.
          </p>
          <p className="fs-6 mb-0" style={{ color: '#cbd5e1' }}>
            Skilled in Java, JavaScript, React.js, React Native, Node.js, Express.js, MySQL, PostgreSQL, and MongoDB. Experienced in building responsive web and mobile applications, debugging, testing, and implementing scalable solutions through real-world projects and internship experience at <strong className="text-white bg-dark px-2 py-1 rounded border border-secondary border-opacity-40">ShuKshi Coders Infotech Pvt. Ltd. (SK Coders)</strong>.
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="mb-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
            <h3 className="fw-bold text-white mb-0 d-flex align-items-center gap-2">
              <Code className="text-cyan" size={24} />
              Technical Skills & Competencies
            </h3>

            {/* Filter buttons */}
            <div className="d-flex flex-wrap gap-2">
              <button
                className={`btn btn-sm ${activeTab === 'all' ? 'btn-cyan' : 'btn-outline-cyan'}`}
                onClick={() => setActiveTab('all')}
              >
                All Skills
              </button>
              <button
                className={`btn btn-sm ${activeTab === 'frontend' ? 'btn-cyan' : 'btn-outline-cyan'}`}
                onClick={() => setActiveTab('frontend')}
              >
                Frontend & Mobile
              </button>
              <button
                className={`btn btn-sm ${activeTab === 'backend' ? 'btn-cyan' : 'btn-outline-cyan'}`}
                onClick={() => setActiveTab('backend')}
              >
                Backend & DB
              </button>
            </div>
          </div>

          <div className="row g-4">
            {skillCategories
              .filter(cat => {
                if (activeTab === 'all') return true;
                if (activeTab === 'frontend') return cat.id === 'frontend' || cat.id === 'languages';
                if (activeTab === 'backend') return cat.id === 'backend' || cat.id === 'databases' || cat.id === 'concepts';
                return true;
              })
              .map((category, index) => (
                <div key={index} className="col-md-6 col-lg-4">
                  <div className="glass-card p-4 h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="p-2 rounded-3 bg-dark border border-secondary border-opacity-30">
                        {category.icon}
                      </div>
                      <h5 className="fw-bold text-white mb-0">{category.title}</h5>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {category.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="tech-badge">
                          <CheckCircle2 size={13} className="text-cyan" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Education & Training Section */}
        <div className="row g-4 mb-5">
          
          {/* Education Timeline */}
          <div className="col-lg-7">
            <div className="glass-card p-4 p-md-5 h-100">
              <h3 className="fw-bold text-white mb-4 d-flex align-items-center gap-2">
                <GraduationCap className="text-cyan" size={26} />
                Educational Qualifications
              </h3>

              <div className="d-flex flex-column gap-4">
                {educationList.map((edu, idx) => (
                  <div key={idx} className="p-4 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30">
                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                      <h5 className="fw-bold text-white mb-0">{edu.degree}</h5>
                      <span className={`badge ${edu.badgeClass} px-3 py-1 rounded-pill fw-bold`}>
                        {edu.period}
                      </span>
                    </div>
                    <p className="mb-3 fs-6" style={{ color: '#cbd5e1' }}>{edu.institution}</p>
                    <div className="d-flex align-items-center gap-2">
                      <span className="badge bg-cyan text-cyan border border-cyan px-3 py-2 fs-6 rounded-3 fw-bold">
                        Score: {edu.score}
                      </span>
                      <small className="text-light">({edu.status})</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Training & Certifications Column */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-4 h-100">
              
              {/* Training Card */}
              <div className="glass-card p-4">
                <h4 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                  <BookOpen className="text-purple" size={22} />
                  Professional Training
                </h4>
                <div className="p-3 rounded-3 bg-dark bg-opacity-70 border border-secondary border-opacity-30 mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <h6 className="fw-bold text-white mb-0">Java Development Training</h6>
                    <span className="badge bg-amber text-amber border border-warning px-2 py-1 fw-bold">120 Hours</span>
                  </div>
                  <small className="text-cyan d-block mb-2 fw-semibold">Friends Union for Energizing Lives</small>
                  <ul className="list-unstyled text-light small mb-0 d-flex flex-column gap-2">
                    <li className="d-flex align-items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald mt-1 flex-shrink-0" />
                      <span style={{ color: '#cbd5e1' }}>Hands-on training on OOP, Collections Framework, Exception Handling & JDBC.</span>
                    </li>
                    <li className="d-flex align-items-start gap-2">
                      <CheckCircle2 size={16} className="text-emerald mt-1 flex-shrink-0" />
                      <span style={{ color: '#cbd5e1' }}>Practical experience in database design & SQL query optimization using MySQL.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Certifications Card */}
              <div className="glass-card p-4 flex-grow-1">
                <h4 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                  <Award className="text-amber" size={22} />
                  Certifications
                </h4>
                <div className="d-flex flex-column gap-2">
                  {certifications.map((cert, cIdx) => (
                    <div key={cIdx} className="p-3 rounded-3 bg-dark bg-opacity-70 border border-secondary border-opacity-30 d-flex align-items-center justify-content-between">
                      <div>
                        <div className="fw-bold text-white fs-6">{cert.title}</div>
                        <small className="text-cyan fw-semibold">{cert.issuer}</small>
                      </div>
                      <span className="badge bg-secondary bg-opacity-30 text-light border border-secondary border-opacity-40 rounded-pill px-2 py-1 small">
                        {cert.type}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Navigation Buttons */}
        <div className="d-flex justify-content-between align-items-center pt-3">
          <button className="btn btn-outline-cyan d-flex align-items-center gap-2" onClick={() => navigate('/')}>
            <ArrowLeft size={18} /> Home
          </button>
          <button className="btn btn-cyan d-flex align-items-center gap-2" onClick={() => navigate('/experience')}>
            Work Experience <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;