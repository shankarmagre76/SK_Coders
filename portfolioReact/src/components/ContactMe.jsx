import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, MapPin, Send, Download, Copy, Check, FileText, ArrowLeft } from "lucide-react";

function ContactMe() {
  const navigate = useNavigate();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shankarmagre054@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("9421057922");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      e.target.reset();
    }, 4000);
  };

  return (
    <div className="py-5">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill glass-card border-cyan mb-3">
            <Mail size={16} className="text-cyan" />
            <small className="gradient-text fw-bold text-uppercase tracking-wider">Get In Touch</small>
          </div>
          <h1 className="display-5 fw-extrabold text-white mb-3">
            Contact <span className="gradient-text">Me</span>
          </h1>
          <p className="lead text-light mx-auto" style={{ maxWidth: '650px', color: '#cbd5e1' }}>
            Have an exciting opportunity, project proposal, or question? Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="row g-4 mb-5">
          
          {/* Left Column - Contact Information */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-4 h-100">
              
              {/* Contact Details Card */}
              <div className="glass-card p-4 p-md-5 border-cyan">
                <h4 className="fw-bold text-white mb-4">Contact Information</h4>
                
                <div className="d-flex flex-column gap-4">
                  {/* Email Box */}
                  <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30">
                    <div className="p-2 rounded-3 bg-cyan text-cyan">
                      <Mail size={22} />
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-cyan d-block fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Email Address</small>
                      <a href="mailto:shankarmagre054@gmail.com" className="text-white text-decoration-none fw-bold fs-6">
                        shankarmagre054@gmail.com
                      </a>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-cyan text-light border-0 p-2"
                      onClick={handleCopyEmail}
                      title="Copy Email"
                    >
                      {copiedEmail ? <Check size={18} className="text-emerald" /> : <Copy size={18} />}
                    </button>
                  </div>

                  {/* Phone Box */}
                  <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30">
                    <div className="p-2 rounded-3 bg-emerald text-emerald">
                      <Phone size={22} />
                    </div>
                    <div className="flex-grow-1">
                      <small className="text-emerald d-block fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Phone / WhatsApp</small>
                      <a href="tel:9421057922" className="text-white text-decoration-none fw-bold fs-6">
                        +91 9421057922
                      </a>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-cyan text-light border-0 p-2"
                      onClick={handleCopyPhone}
                      title="Copy Phone"
                    >
                      {copiedPhone ? <Check size={18} className="text-emerald" /> : <Copy size={18} />}
                    </button>
                  </div>

                  {/* Location Box */}
                  <div className="d-flex align-items-center gap-3 p-3 rounded-4 bg-dark bg-opacity-70 border border-secondary border-opacity-30">
                    <div className="p-2 rounded-3 bg-purple text-purple">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <small className="text-purple d-block fw-bold text-uppercase tracking-wider" style={{ fontSize: '0.75rem' }}>Current Location</small>
                      <span className="text-white fw-bold fs-6">
                        Pune / Chhatrapati Sambhajinagar, MH
                      </span>
                    </div>
                  </div>
                </div>

                {/* Social Profiles */}
                <div className="mt-4 pt-4 border-top border-secondary border-opacity-30">
                  <small className="text-cyan d-block mb-3 fw-bold text-uppercase tracking-wider">Social Connect</small>
                  <div className="d-flex gap-3">
                    <a
                      href="https://github.com/shankarmagre76"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-cyan flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="fa-brands fa-github fs-5"></i>
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/shankarmagre76"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-cyan flex-grow-1 d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="fa-brands fa-linkedin fs-5"></i>
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Download Resume Card */}
              <div className="glass-card p-4 text-center border-cyan">
                <div className="p-3 rounded-circle bg-cyan text-cyan d-inline-block mb-3">
                  <FileText size={32} />
                </div>
                <h5 className="fw-bold text-white mb-2">Shankar Magre - Resume</h5>
                <p className="text-light small mb-4" style={{ color: '#cbd5e1' }}>
                  Full Stack & Mobile Developer resume with experience, projects, skills, education & certifications.
                </p>
                <a
                  href="/src/assets/Shankar Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-cyan w-100 d-flex align-items-center justify-content-center gap-2"
                >
                  <Download size={18} />
                  <span>Download Complete Resume</span>
                </a>
              </div>

            </div>
          </div>

          {/* Right Column - Interactive Form */}
          <div className="col-lg-7">
            <div className="glass-card p-4 p-md-5 h-100">
              <h4 className="fw-bold text-white mb-4 d-flex align-items-center gap-2">
                <Send className="text-cyan" size={24} />
                Send Me a Message
              </h4>

              {submitted ? (
                <div className="p-4 rounded-4 bg-emerald bg-opacity-20 border border-success border-opacity-40 text-center my-4">
                  <Check size={48} className="text-emerald mb-3" />
                  <h4 className="fw-bold text-white mb-2">Message Sent Successfully!</h4>
                  <p className="text-light mb-0">
                    Thank you for getting in touch. I will read your message and reply back as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label text-white fw-bold">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control bg-dark text-white border-secondary border-opacity-40 p-3"
                        placeholder="e.g. Rahul Sharma"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label text-white fw-bold">Your Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control bg-dark text-white border-secondary border-opacity-40 p-3"
                        placeholder="e.g. rahul@example.com"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="subject" className="form-label text-white fw-bold">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-control bg-dark text-white border-secondary border-opacity-40 p-3"
                        placeholder="e.g. Job Opportunity / Project Discussion"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="message" className="form-label text-white fw-bold">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className="form-control bg-dark text-white border-secondary border-opacity-40 p-3"
                        placeholder="Write your message here..."
                        required
                      ></textarea>
                    </div>

                    <div className="col-12 pt-2">
                      <button type="submit" className="btn btn-cyan btn-lg w-100 d-flex align-items-center justify-content-center gap-2">
                        <Send size={20} />
                        <span>Send Direct Message</span>
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Back Navigation */}
        <div className="d-flex justify-content-start pt-3">
          <button className="btn btn-outline-cyan d-flex align-items-center gap-2" onClick={() => navigate('/projects')}>
            <ArrowLeft size={18} /> Back to Projects
          </button>
        </div>

      </div>
    </div>
  );
}

export default ContactMe;