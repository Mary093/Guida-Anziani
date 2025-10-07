import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";
import Aiutami from "../Aiutami";
import LoginForm from "../login/LoginForm";
import { useNavbarViewModel } from "./NavbarViewModel"
import { useAuth } from "../../AuthContext";

export default function Navbar() {
  const {
    isLarge,
    toggleFont,

    aiutamiOpen,
    openAiutami,
    closeAiutami,

    loginOpen,
    openLogin,
    closeLogin,
  } = useNavbarViewModel();

  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Chiudi menu mobile se click fuori navbar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest('.navbar')) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isMenuOpen]);

  return (
    <>
      <nav className="navbar is-spaced site-navbar" role="navigation" aria-label="main navigation">
        <div className="container">
          <div className="navbar-brand">
            <span className="navbar-item site-logo has-text-weight-bold">
              Senior Support
            </span>

            {/* Burger menu */}
            <div
              className={`navbar-burger ${isMenuOpen ? 'is-active' : ''}`}
              role="button"
              tabIndex={0}
              aria-label="menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsMenuOpen(!isMenuOpen);
                }
              }}
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </div>
          </div>


          {/* Menu principale */}
          <div className={`navbar-menu ${isMenuOpen ? 'is-active' : ''}`}>
            <div className="navbar-start">
              <div className="navbar-item">
                <Link to="/" className="button is-light custom-btn" onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
              </div>
              {isAuthenticated && (
                <div className="navbar-item">
                  <Link to="/IlMioSpazio" className="button is-light custom-btn" onClick={() => setIsMenuOpen(false)}>
                    Il mio spazio
                  </Link>
                </div>
              )}
            </div>

            {/* Sezione destra: auth + utility buttons */}
            <div className="navbar-end">
              {/* Se non autenticato: pulsante login/register */}
              {!isAuthenticated ? (
                <div className="navbar-item">
                  <button
                    className="button is-light custom-btn"
                    onClick={() => {
                      openLogin();
                      setIsMenuOpen(false);
                    }}
                    aria-haspopup="dialog"
                    aria-expanded={loginOpen}
                  >
                    Accedi o Registrati
                  </button>
                </div>
              ) : (
                // Se autenticato: nome utente + logout
                <div className="navbar-item">
                  <div className="buttons">
                    <span className="button is-static">{user?.name ?? "Utente"}</span>
                    <button className="button is-light" onClick={logout}>
                      Esci
                    </button>
                  </div>
                </div>
              )}

              <div className="navbar-item">
                <button
                  className="button custom-help-btn"
                  onClick={() => {
                    openAiutami();
                    setIsMenuOpen(false);
                  }}
                >
                  AIUTAMI
                </button>
              </div>

              <div className="navbar-item">
                <button
                  className="button aplus-btn"
                  onClick={() => {
                    toggleFont();
                    setIsMenuOpen(false);
                  }}
                  aria-pressed={isLarge}
                  title={isLarge ? "Riduci testo" : "Ingrandisci testo"}
                >
                  {isLarge ? "A-" : "A+"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Modal wizard assistenza */}
      <Aiutami open={aiutamiOpen} onClose={closeAiutami} onNavigate={(url) => navigate(url)} />

      {/* Modal login/register: overlay + form centrato */}
      {loginOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          boxSizing: 'border-box',
          zIndex: 1100
        }}>
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh' }} onClick={closeLogin} />
          <div style={{ position: 'relative', zIndex: 1101, width: 'min(640px, 100%)' }}>
            <button onClick={closeLogin} style={{ position: 'absolute', top: -12, right: -12, zIndex: 1102, background: '#fff', border: '1px solid #e5e7eb', borderRadius: '9999px', width: 36, height: 36, lineHeight: '36px', textAlign: 'center', fontSize: '1.25rem', cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,0,0,0.12)' }} aria-label="Chiudi">&times;</button>
            <LoginForm onSuccess={closeLogin} />
          </div>
        </div>
      )}
    </>
  );
}
