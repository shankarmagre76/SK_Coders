import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FolderGit2, CheckCircle2, ArrowRight, ArrowLeft, Users } from "lucide-react";

function Projects() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");

  const projectList = [
    {
      id: "sentiment",
      category: "backend",
      title: "Sentiment Analysis System",
      badge: "Java & NLP Project",
      teamSize: "Team Size: 4",
      description: "Developed a sentiment analysis system using Java, NLP algorithms, and PostgreSQL database to classify textual data into positive, negative, and neutral categories.",
      techStack: ["Java", "PostgreSQL", "NLP", "JDBC", "Data Structures"],
      keyFeatures: [
        "Java-based NLP preprocessing pipeline (Tokenization, Stop-word removal, Stemming)",
        "JDBC database integration for efficient model prediction storage",
        "Higher sentiment prediction accuracy with structured database queries",
        "Modular backend architecture with clean design patterns"
      ],
      githubUrl: "https://github.com/shankarmagre76"
    },
    {
      id: "elearning",
      category: "fullstack",
      title: "E-Learning Platform",
      badge: "MERN Stack Full Stack",
      teamSize: "Full Stack Developer",
      description: "Designed and built a complete full-stack E-Learning web application featuring user authentication, course management, video/image media uploads, and dynamic RESTful APIs.",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "Multer", "Tailwind CSS"],
      keyFeatures: [
        "Secure JWT-based authentication & role authorization",
        "Responsive React.js interface with React Router navigation",
        "Image and video course media uploads integrated with Multer middleware",
        "REST API endpoints with Express.js and MongoDB database schemas"
      ],
      githubUrl: "https://github.com/shankarmagre76"
    },
    {
      id: "elegantprime",
      category: "mobile",
      title: "Elegant Prime Mobile App",
      badge: "Android & iOS App (Internship)",
      teamSize: "SK Coders Team",
      description: "Contributed during internship at ShuKshi Coders Infotech to build frontend screens, integrate REST APIs, troubleshoot UI issues, and support deployment for Android and iOS devices.",
      techStack: ["React Native", "REST API", "Android Studio", "Xcode", "Git/GitHub"],
      keyFeatures: [
        "Cross-platform mobile UI screens for Android and iOS",
        "Seamless REST API integration for real-time app state synchronization",
        "Optimized mobile application responsiveness and bug resolution",
        "Active participation in code reviews and version control workflows"
      ],
      githubUrl: "https://github.com/shankarmagre76"
    },
    {
      id: "hostelmgmt",
      category: "web",
      title: "Hostel Management System",
      badge: "Management Web App (Internship)",
      teamSize: "SK Coders Team",
      description: "Implemented modern frontend interfaces for a comprehensive Hostel Management System, delivering interactive dashboards for room allocations, student records, and facility monitoring.",
      techStack: ["React.js", "JavaScript", "HTML5/CSS3", "REST APIs", "Bootstrap"],
      keyFeatures: [
        "Responsive, user-friendly frontend interface design",
        "Smooth user interaction flows for hostel administration tasks",
        "Collaborative UI stability enhancements and bug fixing",
        "Clean, maintainable component code architecture"
      ],
      githubUrl: "https://github.com/shankarmagre76"
    }
  ];

  return (
    <div className="py-5">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill glass-card border-cyan mb-3">
            <FolderGit2 size={16} className="text-cyan" />
            <small className="gradient-text fw-bold text-uppercase tracking-wider">Portfolio Showcase</small>
          </div>
          <h1 className="display-5 fw-extrabold text-white mb-3">
            Featured <span className="gradient-text">Projects</span>
          </h1>
          <p className="lead text-light mx-auto" style={{ maxWidth: '650px', color: '#cbd5e1' }}>
            Real-world software applications demonstrating full stack engineering, mobile development, backend APIs, and NLP algorithms.
          </p>

          {/* Filter Pills */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
            <button
              className={`btn btn-sm ${filter === 'all' ? 'btn-cyan' : 'btn-outline-cyan'}`}
              onClick={() => setFilter('all')}
            >
              All Projects ({projectList.length})
            </button>
            <button
              className={`btn btn-sm ${filter === 'fullstack' ? 'btn-cyan' : 'btn-outline-cyan'}`}
              onClick={() => setFilter('fullstack')}
            >
              Full Stack (MERN)
            </button>
            <button
              className={`btn btn-sm ${filter === 'mobile' ? 'btn-cyan' : 'btn-outline-cyan'}`}
              onClick={() => setFilter('mobile')}
            >
              Mobile & Internship
            </button>
            <button
              className={`btn btn-sm ${filter === 'backend' ? 'btn-cyan' : 'btn-outline-cyan'}`}
              onClick={() => setFilter('backend')}
            >
              Java & Database
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="row g-4 mb-5">
          {projectList
            .filter(p => filter === 'all' || p.category === filter || (filter === 'mobile' && p.category === 'web'))
            .map((project) => (
              <div key={project.id} className="col-lg-6">
                <div className="glass-card p-4 p-md-5 h-100 d-flex flex-column justify-content-between relative overflow-hidden">
                  
                  <div>
                    {/* Header Badges */}
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                      <span className="badge bg-cyan text-cyan border border-cyan px-3 py-2 rounded-pill fw-bold">
                        {project.badge}
                      </span>
                      <span className="d-flex align-items-center gap-1 text-amber fw-semibold small">
                        <Users size={14} className="text-amber" />
                        {project.teamSize}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="fw-bold text-white mb-3">{project.title}</h3>
                    <p className="fs-6 mb-4" style={{ color: '#e2e8f0' }}>{project.description}</p>

                    {/* Key Features */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-white mb-3 d-flex align-items-center gap-2">
                        <CheckCircle2 size={18} className="text-cyan" />
                        Key Technical Features
                      </h6>
                      <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                        {project.keyFeatures.map((feat, fIdx) => (
                          <li key={fIdx} className="d-flex align-items-start gap-2 text-light fs-6">
                            <span className="text-cyan fw-bold mt-1">•</span>
                            <span style={{ color: '#cbd5e1' }}>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Badges */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-cyan mb-2 small text-uppercase tracking-wider">Technologies Used</h6>
                      <div className="d-flex flex-wrap gap-2">
                        {project.techStack.map((tech, tIdx) => (
                          <span key={tIdx} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="pt-3 border-top border-secondary border-opacity-30 d-flex gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-cyan btn-sm flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="fa-brands fa-github fs-5"></i>
                      <span>Source Code</span>
                    </a>
                  </div>

                </div>
              </div>
            ))}
        </div>

        {/* Bottom Navigation */}
        <div className="d-flex justify-content-between align-items-center pt-3">
          <button className="btn btn-outline-cyan d-flex align-items-center gap-2" onClick={() => navigate('/experience')}>
            <ArrowLeft size={18} /> Work Experience
          </button>
          <button className="btn btn-cyan d-flex align-items-center gap-2" onClick={() => navigate('/contact')}>
            Contact Me <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default Projects;