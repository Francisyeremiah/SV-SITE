import { useState, useEffect, useRef } from "react";
import "./App.css";
import logo from "./assets/app.png";
import devLogo from "./assets/heatherfeng.png"; 

import screen1 from "./assets/Screenshot_20260625_094645.png"; 
import screen2 from "./assets/Screenshot_20260625_094706.png";
import screen3 from "./assets/Screenshot_20260625_094722.png"; 
import screen4 from "./assets/Screenshot_20260625_094909.png";
import screen5 from "./assets/Screenshot_20260625_094941.png";
import screen6 from "./assets/Screenshot_20260625_095011.png";
import screen7 from "./assets/Screenshot_20260625_095044.png";
import screen8 from "./assets/Screenshot_20260625_095110.png";
import screen9 from "./assets/Screenshot_20260625_095139.png";

export default function App() {
  const screens = [screen1, screen2, screen3, screen4, screen5, screen6, screen7, screen8, screen9];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true); 
  
  const dragStartX = useRef(0);
  const isDragging = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % screens.length);
    }, 3500); 
    return () => clearInterval(timer);
  }, [screens.length, currentIndex]);

  const handleDragStart = (e) => {
    isDragging.current = true;
    dragStartX.current = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
  };

  const handleDragEnd = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;

    const dragEndX = e.type === "touchend" ? e.changedTouches[0].clientX : e.clientX;
    const dragDistance = dragStartX.current - dragEndX;
    const swipeThreshold = 40; 

    if (dragDistance > swipeThreshold) {
      setCurrentIndex((prev) => (prev + 1) % screens.length);
    } else if (dragDistance < -swipeThreshold) {
      setCurrentIndex((prev) => (prev - 1 + screens.length) % screens.length);
    }
  };

  return (
    <div className={`landing-wrapper ${isDarkMode ? "dark-theme" : "light-theme"}`}>
      
      {/* Top Navigation Header Layout */}
      <header className="global-header">
        <div className="dev-brand">
          <img src={devLogo} alt="heatherfeng" className="dev-logo-img" />
        </div>
        
        <button 
          className="theme-toggle-btn" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          aria-label="Toggle layout theme"
        >
          {isDarkMode ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          )}
        </button>
      </header>

      {/* Main Container Content */}
      <div className="main-content-layout">
        <main className="hero-container">
          {/* Text Section */}
          <section className="brand-content">
            <div className="logo-badge">
              <img src={logo} alt="Smart Voucher" className="app-logo" />
              <span className="badge-text">v1.0 Ready</span>
            </div>
            
            <h1 className="hero-title">
              Smart <span className="highlight">Voucher</span>
            </h1>
            
            <p className="hero-description">
              Scan vouchers instantly using AI OCR technology. 
              Save history, view results, and recharge faster.
            </p>
            
            <div className="action-area">
              <a className="prime-download-btn" href="/SmartVoucher.apk" download>
                Download APK
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15L17 10H14V4H10V10H7L12 15Z" fill="currentColor"/>
                  <path d="M19 18H5V16H19V18Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </section>

          {/* Swipe Showcase Section */}
          <section className="showcase-viewport">
            <div 
              className="slider-wrapper"
              onTouchStart={handleDragStart}
              onTouchEnd={handleDragEnd}
              onMouseDown={handleDragStart}
              onMouseUp={handleDragEnd}
            >
              <div 
                className="slider-strip" 
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {screens.map((screenSrc, index) => (
                  <div className="slide-card" key={index}>
                    <img 
                      src={screenSrc} 
                      alt={`Smart Voucher UI Display ${index + 1}`} 
                      className="app-screenshot" 
                      draggable="false"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pagination-dots">
              {screens.map((_, index) => (
                <button 
                  key={index} 
                  className={`indicator-dot ${index === currentIndex ? "active" : ""}`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Show view ${index + 1}`}
                />
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Modern, Minimal Professional Footer */}
      <footer className="global-footer">
        <div className="footer-divider"></div>
        <div className="footer-content">
          <p className="copyright-text">© {new Date().getFullYear()} Smart Voucher. All rights reserved.</p>
          
          <div className="contact-links">
            {/* Email Contact Link */}
            <a href="mailto:heatherfeng00@gmail.com" className="contact-item">
              <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              <span>heatherfeng00@gmail.com</span>
            </a>
            
            {/* WhatsApp Contact Link */}
            <a href="https://wa.me/255696682429" target="_blank" rel="noopener noreferrer" className="contact-item">
              <svg className="contact-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              <span>+255 696 682 429</span>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}