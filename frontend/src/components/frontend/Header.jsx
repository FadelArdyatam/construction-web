import React from "react";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { useLocation } from "react-router-dom";

const Header = () => {
  const path = useLocation();
  const getNavClass = (currentPath) => {
    if (path.pathname.includes(currentPath) && currentPath !== "/") {
      return "active";
    }
    return currentPath === path.pathname ? "active" : "";
  };
  return (
    <header className="position-sticky top-0 bg-white" style={{ zIndex: 1030, boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
      <div className="container py-3">
        <Navbar expand="lg">
          <Navbar.Brand href="/" className="logo">
            <span>Ikhtiar Mulia</span> Konstruksi
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-lg-center">
              <Nav.Link href="/" className={getNavClass("/")}>
                Beranda
              </Nav.Link>
              <Nav.Link href="/about" className={getNavClass("/about")}>
                Tentang Kami
              </Nav.Link>
              <Nav.Link href="/services" className={getNavClass("/services")}>
                Layanan
              </Nav.Link>
              <Nav.Link href="/projects" className={getNavClass("/projects")}>
                Proyek
              </Nav.Link>
              <Nav.Link href="/blogs" className={getNavClass("/blogs")}>
                Blog
              </Nav.Link>
              <a href="/contact-us" className="btn btn-primary ms-lg-3 mt-3 mt-lg-0">Dapatkan Penawaran</a>
              <Nav.Link
                href="/contact-us"
                className={getNavClass("/contact-us")}
              >
                Hubungi Kami
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Navbar>
      </div>
    </header>
  );
};

export default Header;
