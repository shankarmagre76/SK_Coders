import { NavLink } from "react-router-dom";
import { Home, User, Briefcase, FolderGit2, Mail, Download } from "lucide-react";
import profileImage from "../assets/image.png";

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark glass-nav sticky-top py-3">
      <div className="container">
        <NavLink to="/" className="navbar-brand d-flex align-items-center gap-3 text-decoration-none">
          <div className="avatar-frame" style={{ padding: '2px' }}>
            <img
              src={profileImage}
              alt="Shankar Magre"
              width="42"
              height="42"
              style={{ borderRadius: '50%' }}
            />
          </div>
          <div>
            <div className="fw-bold text-white fs-5" style={{ lineHeight: '1.2' }}>Shankar Magre</div>
            <small className="gradient-text fw-semibold" style={{ fontSize: '0.75rem' }}>Full Stack & Mobile Dev</small>
          </div>
        </NavLink>

        <button
          className="navbar-toggler border-0 text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarContent">
          <ul className="navbar-nav align-items-center gap-1 my-3 my-lg-0">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                <Home size={18} />
                <span>Home</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                <User size={18} />
                <span>About</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/experience" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                <Briefcase size={18} />
                <span>Experience</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/projects" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                <FolderGit2 size={18} />
                <span>Projects</span>
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className={({ isActive }) => `nav-link-custom ${isActive ? 'active' : ''}`}>
                <Mail size={18} />
                <span>Contact</span>
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2 ms-lg-3 pt-2 pt-lg-0 border-top border-lg-0 border-secondary">
            <a
              href="https://github.com/shankarmagre76"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-cyan p-2 d-flex align-items-center justify-content-center"
              title="GitHub Profile"
            >
              <i className="fa-brands fa-github fs-5"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/shankarmagre76"
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-cyan p-2 d-flex align-items-center justify-content-center"
              title="LinkedIn Profile"
            >
              <i className="fa-brands fa-linkedin fs-5"></i>
            </a>
            <NavLink to="/contact" className="btn btn-sm btn-cyan d-flex align-items-center gap-2">
              <Download size={16} />
              <span>Hire / Contact</span>
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
