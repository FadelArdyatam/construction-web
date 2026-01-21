import React from "react";

const Hero = () => {
  return (
    <main>
      <section className="section-1">
        <div className="hero d-flex align-items-center position-relative">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <span>Mitra Konstruksi Tepercaya</span>
                <h1 className="mb-3">
                  Wujudkan Proyek Impian
                  <br className="d-none d-md-block" /> dengan Presisi & Kualitas
                </h1>
                <p className="mb-4">
                  Dari perencanaan hingga serah terima, kami menghadirkan
                  standar tinggi, manajemen yang rapi, dan hasil yang
                  dapat diandalkan untuk kebutuhan residensial maupun komersial.
                </p>
                <div className="d-flex flex-column flex-md-row gap-3">
                  <a href="/contact-us" className="btn btn-primary large-btn">
                    Hubungi Kami
                  </a>
                  <a href="/projects" className="btn btn-secondary large-btn">
                    Lihat Proyek
                  </a>
                </div>
              </div>
              <div className="col-lg-5 d-none d-lg-block">
                <div className="card shadow border-0" style={{ borderRadius: 20 }}>
                  <div className="card-body p-4">
                    <h3 className="h5 mb-3">Mengapa Memilih Kami?</h3>
                    <ul className="mb-0">
                      <li className="mb-2">Tim berpengalaman & bersertifikat</li>
                      <li className="mb-2">Pengawasan mutu berlapis</li>
                      <li className="mb-2">Estimasi transparan & tepat waktu</li>
                      <li>After-service yang responsif</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Hero;