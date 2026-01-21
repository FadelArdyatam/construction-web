import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3">
            <h3 className="mb-3">Ikhtiar Mulia Konstruksi</h3>
            <div className="pe-5">
              <p>
                Our post-construction services gives you peace of mind knowing
                that we are still here for you even after.
              </p>
            </div>
          </div>
          <div className="col-md-3">
            <h3 className="mb-3">Layanan Kami</h3>
            <ul>
              <li>
                <a href="">Konstruksi Spesialis</a>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h3 className="mb-3">Tautan Cepat</h3>
            <ul>
              <li>
                <a href="">Tentang Kami</a>
              </li>
              <li>
                <a href="">Layanan</a>
              </li>
              <li>
                <a href="">Proyek</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
              <li>
                <a href="">Hubungi Kami</a>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h3 className="mb-3">Kontak</h3>
            <ul>
              <li>(888-000-0000)</li>
              <li>info@example.com</li>
              <li>B-18X, Rajaji Puram</li>
              <li>Lucknow, Uttar Pradesh, 226017</li>
              <li>0522400XXXX</li>
            </ul>
          </div>
          <hr />
          <div className="text-center pt-4">
            Copyright &copy; {year} All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
