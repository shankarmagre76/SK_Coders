import { useNavigate } from "react-router-dom";
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight, ArrowLeft, Layers, Smartphone, Code2, GitBranch } from "lucide-react";

function Experience() {
  const navigate = useNavigate();

  return (
    <div className="py-5">
      <div className="container">
        {/* Header Title */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill glass-card border-cyan mb-3">
            <Briefcase size={16} className="text-cyan" />
            <small className="gradient-text fw-bold text-uppercase tracking-wider">Career Journey</small>
          </div>
          <h1 className="display-5 fw-extrabold text-white mb-3">
            Work <span className="gradient-text">Experience</span>
          </h1>
          <p className="lead text-light mx-auto" style={{ maxWidth: '650px', color: '#cbd5e1' }}>
            Real-world industry experience building Android & iOS mobile applications and scalable web applications during my internship.
          </p>
        </div>

        {/* Experience Timeline Card */}
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="glass-card p-4 p-md-5 mb-5 relative overflow-hidden border-cyan">
              {/* Top Banner Accent */}
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center pb-4 mb-4 border-bottom border-secondary border-opacity-30 gap-3">
                <div>
                  <span className="badge bg-cyan text-cyan border border-cyan px-3 py-2 rounded-pill fw-bold mb-2">
                    Internship Experience
                  </span>
                  <h2 className="h3 fw-bold text-white mb-1">
                    ShuKshi Coders Infotech Pvt. Ltd. <span className="gradient-text">(SK Coders)</span>
                  </h2>
                  <div className="d-flex flex-wrap align-items-center gap-3 fs-6 mt-2">
                    <span className="d-flex align-items-center gap-1 text-cyan fw-semibold">
                      <Briefcase size={16} className="text-cyan" /> Full Stack & Mobile Developer Intern
                    </span>
                    <span className="d-flex align-items-center gap-1 text-light">
                      <MapPin size={16} className="text-danger" /> Chhatrapati Sambhajinagar, MH
                    </span>
                  </div>
                </div>
                <div className="text-md-end">
                  <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-dark border border-secondary border-opacity-40 text-light fw-bold">
                    <Calendar size={18} className="text-cyan" />
                    <span>Nov 2025 – June 2026</span>
                  </div>
                </div>
              </div>

              {/* Key Contributions & Highlights */}
              <h4 className="fw-bold text-white mb-4 d-flex align-items-center gap-2">
                <Layers className="text-cyan" size={22} />
                Key Contributions & Accomplishments
              </h4>

              <div className="row g-4 mb-4">
                {/* Project Highlight 1 */}
                <div className="col-md-6">
                  <div className="p-4 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30 h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="p-2 rounded-3 bg-cyan text-cyan">
                        <Smartphone size={24} />
                      </div>
                      <div>
                        <h5 className="fw-bold text-white mb-0">Elegant Prime Mobile App</h5>
                        <small className="text-cyan fw-semibold">Android & iOS Cross-Platform</small>
                      </div>
                    </div>
                    <ul className="list-unstyled d-flex flex-column gap-2 text-light mb-0">
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Designed and implemented responsive frontend screens for mobile users.</span>
                      </li>
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Integrated secure REST APIs to drive dynamic mobile content and features.</span>
                      </li>
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Performed comprehensive QA testing, bug fixing, and app deployment activities.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Project Highlight 2 */}
                <div className="col-md-6">
                  <div className="p-4 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30 h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="p-2 rounded-3 bg-purple text-purple">
                        <Code2 size={24} />
                      </div>
                      <div>
                        <h5 className="fw-bold text-white mb-0">Hostel Management System</h5>
                        <small className="text-purple fw-semibold">Web & Management Frontend</small>
                      </div>
                    </div>
                    <ul className="list-unstyled d-flex flex-column gap-2 text-light mb-0">
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Built user-centric UI components for efficient room & student management.</span>
                      </li>
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Optimized screen rendering and interaction flows for seamless UX.</span>
                      </li>
                      <li className="d-flex align-items-start gap-2">
                        <CheckCircle2 size={18} className="text-emerald flex-shrink-0 mt-1" />
                        <span>Collaborated with senior devs to resolve complex UI/functional bottlenecks.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Version Control & Quality Assurance */}
              <div className="p-4 rounded-4 bg-dark bg-opacity-60 border border-secondary border-opacity-30">
                <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                  <GitBranch size={20} className="text-cyan" />
                  Engineering Workflow & Collaboration
                </h5>
                <p className="mb-0" style={{ color: '#e2e8f0' }}>
                  Participated actively in team code reviews, git branching workflows (Git/GitHub), agile sprint planning, software debugging, and quality assurance testing. Solved application stability issues to ensure high reliability across mobile and web deployments.
                </p>
              </div>

              {/* Tech Stack Pills */}
              <div className="mt-4 pt-3 border-top border-secondary border-opacity-30 d-flex flex-wrap align-items-center gap-2">
                <span className="text-white fw-bold me-2">Technologies Used:</span>
                <span className="tech-badge">React.js</span>
                <span className="tech-badge">React Native</span>
                <span className="tech-badge">Java</span>
                <span className="tech-badge">REST API</span>
                <span className="tech-badge">Git & GitHub</span>
                <span className="tech-badge">Android Studio</span>
                <span className="tech-badge">Xcode</span>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="d-flex justify-content-between align-items-center pt-3">
              <button className="btn btn-outline-cyan d-flex align-items-center gap-2" onClick={() => navigate('/about')}>
                <ArrowLeft size={18} /> About Me
              </button>
              <button className="btn btn-cyan d-flex align-items-center gap-2" onClick={() => navigate('/projects')}>
                View Projects <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Experience;
