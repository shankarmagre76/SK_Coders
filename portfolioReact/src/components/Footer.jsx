import { Mail, Phone } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-nav py-4 border-top border-secondary border-opacity-30 mt-auto">
      <div className="container">
        <div className="row align-items-center g-3">
          
          {/* Brand Info */}
          <div className="col-md-4 text-center text-md-start">
            <h6 className="fw-extrabold text-white mb-1 fs-5">
              Shankar <span className="gradient-text">Magre</span>
            </h6>
            <small className="d-block fw-semibold" style={{ color: '#cbd5e1' }}>
              Full Stack & Mobile Developer • B.Tech CSE
            </small>
          </div>

          {/* Social Links */}
          <div className="col-md-4 text-center">
            <div className="d-inline-flex align-items-center gap-2">
              <a
                href="https://github.com/shankarmagre76"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-cyan p-2 d-flex align-items-center justify-content-center"
                title="GitHub"
              >
                <i className="fa-brands fa-github fs-5 text-cyan"></i>
              </a>
              <a
                href="https://www.linkedin.com/in/shankarmagre76"
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-cyan p-2 d-flex align-items-center justify-content-center"
                title="LinkedIn"
              >
                <i className="fa-brands fa-linkedin fs-5 text-cyan"></i>
              </a>
              <a
                href="mailto:shankarmagre054@gmail.com"
                className="btn btn-sm btn-outline-cyan p-2 d-flex align-items-center justify-content-center"
                title="Email"
              >
                <Mail size={18} className="text-cyan" />
              </a>
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="col-md-4 text-center text-md-end">
            <small className="d-block mb-1">
              <Mail size={14} className="text-cyan me-1" />
              <a href="mailto:shankarmagre054@gmail.com" className="text-white text-decoration-none fw-semibold">
                shankarmagre054@gmail.com
              </a>
            </small>
            <small className="d-block">
              <Phone size={14} className="text-emerald me-1" />
              <a href="tel:9421057922" className="text-white text-decoration-none fw-semibold">
                +91 9421057922
              </a>
            </small>
          </div>

        </div>

        <div className="text-center pt-3 mt-3 border-top border-secondary border-opacity-30">
          <small className="fw-medium d-flex align-items-center justify-content-center gap-1" style={{ color: '#cbd5e1' }}>
            © {currentYear} Shankar Magre. Built with React & modern web design.
          </small>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
