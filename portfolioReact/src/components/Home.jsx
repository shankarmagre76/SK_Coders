import { useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, Code2, Download, Sparkles, CheckCircle2, Terminal, Cpu, Database } from "lucide-react";
import profileImage from "../assets/image.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="py-5 my-auto">
      <div className="container">
        {/* Main Hero Grid */}
        <div className="row align-items-center g-5 py-4">

          {/* Left Column - Intro & Bio */}
          <div className="col-lg-7 text-center text-lg-start">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill glass-card border-cyan mb-4">
              <Sparkles size={16} className="text-cyan pulse-glow" />
              <span className="text-cyan fw-bold fs-6">Full Stack & Mobile Developer</span>
              <span className="badge bg-success bg-opacity-25 text-emerald border border-success border-opacity-40 rounded-pill ms-2 px-2 py-1">
                Open for Opportunities
              </span>
            </div>

            <h1 className="display-4 fw-extrabold text-white mb-3 tracking-tight">
              Hi, I'm <span className="gradient-text">Shankar Magre</span>
            </h1>

            <h2 className="h4 fw-bold text-light mb-4">
              Building Scalable Web & Cross-Platform Mobile Applications
            </h2>

            <p className="fs-5 mb-4 mx-auto mx-lg-0" style={{ maxWidth: '640px', color: '#e2e8f0', lineHeight: '1.7' }}>
              Computer Science & Engineering graduate with real-world internship experience at <strong className="text-white bg-dark px-2 py-1 rounded border border-secondary border-opacity-30">SK Coders</strong>. Skilled in <span className="text-cyan fw-bold">Java, MERN Stack, React Native, PostgreSQL</span>, and high-performance API integration.
            </p>

            {/* CTA Action Buttons */}
            <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start gap-3 mb-5">
              <button
                className="btn btn-cyan btn-lg d-flex align-items-center gap-2"
                onClick={() => navigate("/projects")}
              >
                <span>View Projects</span>
                <ArrowRight size={20} />
              </button>

              <button
                className="btn btn-outline-cyan btn-lg d-flex align-items-center gap-2"
                onClick={() => navigate("/experience")}
              >
                <Briefcase size={20} />
                <span>Work Experience</span>
              </button>

              <button
                className="btn btn-outline-secondary btn-lg text-white border-secondary border-opacity-50 d-flex align-items-center gap-2"
                onClick={() => navigate("/contact")}
              >
                <Download size={20} />
                <span>Contact / Resume</span>
              </button>
            </div>

            {/* Quick Skills Pills */}
            <div className="pt-3 border-top border-secondary border-opacity-25 text-center text-lg-start">
              <small className="text-cyan d-block mb-3 text-uppercase tracking-wider fw-bold">Primary Tech Stack</small>
              <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
                <span className="tech-badge"><Code2 size={14} className="text-cyan" /> Java</span>
                <span className="tech-badge"><Terminal size={14} className="text-cyan" /> React.js</span>
                <span className="tech-badge"><Cpu size={14} className="text-purple" /> React Native</span>
                <span className="tech-badge"><Terminal size={14} className="text-emerald" /> Node.js & Express</span>
                <span className="tech-badge"><Database size={14} className="text-amber" /> PostgreSQL & MySQL</span>
                <span className="tech-badge"><Database size={14} className="text-emerald" /> MongoDB</span>
              </div>
            </div>
          </div>

          {/* Right Column - Avatar & Glass Stat Cards */}
          <div className="col-lg-5 text-center">
            <div className="position-relative d-inline-block px-3">
              {/* Glow backdrop behind avatar */}
              <div
                className="position-absolute top-50 start-50 translate-middle rounded-circle pulse-glow"
                style={{
                  width: '300px',
                  height: '300px',
                  background: 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(192, 132, 252, 0.2) 50%, transparent 70%)',
                  filter: 'blur(32px)',
                  zIndex: 0
                }}
              ></div>

              {/* Avatar Frame */}
              <div className="avatar-frame animate-float position-relative" style={{ zIndex: 1, padding: '6px' }}>
                <img
                  src={profileImage}
                  alt="Shankar Magre"
                  width="260"
                  height="260"
                  className="rounded-circle shadow-lg"
                  style={{ objectFit: 'cover' }}
                />
              </div>

              {/* Stat Float Card 1 */}
              <div
                className="glass-card position-absolute p-3 text-start d-none d-md-flex align-items-center gap-3 shadow-lg border-cyan"
                style={{ bottom: '-15px', left: '-15px', zIndex: 2, minWidth: '200px' }}
              >
                <div className="p-2 rounded-3 bg-cyan text-cyan">
                  <Briefcase size={22} />
                </div>
                <div>
                  <div className="fw-bold text-white fs-6">SK Coders Intern</div>
                  <small className="text-cyan fw-semibold">Nov 2025 – June 2026</small>
                </div>
              </div>

              {/* Stat Float Card 2 */}
              {/* <div
                className="glass-card position-absolute p-3 text-start d-none d-md-flex align-items-center gap-3 shadow-lg border-purple"
                style={{ top: '10px', right: '-15px', zIndex: 2, minWidth: '190px' }}
              >
                <div className="p-2 rounded-3 bg-purple text-purple">
                  <CheckCircle2 size={22} />
                </div>
                <div>
                  <div className="fw-bold text-white fs-6">4+ Certifications</div>
                  <small className="text-purple fw-semibold">NPTEL IIT Kharagpur</small>
                </div>
              </div> */}

            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="row g-4 mt-5 pt-3">
          <div className="col-md-4">
            <div className="glass-card p-4 h-100 text-start">
              <div className="p-3 rounded-4 bg-cyan text-cyan d-inline-block mb-3">
                <Code2 size={28} />
              </div>
              <h4 className="fw-bold text-white mb-2">Full Stack Development</h4>
              <p className="mb-0" style={{ color: '#cbd5e1' }}>
                End-to-end web architecture using MERN stack (MongoDB, Express, React, Node) and Java backends with secure REST APIs & JWT authentication.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card p-4 h-100 text-start">
              <div className="p-3 rounded-4 bg-purple text-purple d-inline-block mb-3">
                <Cpu size={28} />
              </div>
              <h4 className="fw-bold text-white mb-2">Android & iOS Apps</h4>
              <p className="mb-0" style={{ color: '#cbd5e1' }}>
                Hands-on internship experience crafting responsive mobile app interfaces in React Native, testing, debugging, and REST API integration.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card p-4 h-100 text-start">
              <div className="p-3 rounded-4 bg-emerald text-emerald d-inline-block mb-3">
                <Database size={28} />
              </div>
              <h4 className="fw-bold text-white mb-2">Database & Systems</h4>
              <p className="mb-0" style={{ color: '#cbd5e1' }}>
                Proficient in PostgreSQL, MySQL, JDBC connectivity, sentiment analysis NLP algorithms, and optimized SQL database queries.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;
