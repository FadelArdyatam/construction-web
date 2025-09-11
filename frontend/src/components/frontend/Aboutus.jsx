import React from "react";
import AboutIMG from "../../assets/images/about-us.jpg";
const Aboutus = () => {
  return (
    <section className="section-2 py-5">
      <div className="container py-5">
        <div className="row">
          <div className="col-md-6">
            <img src={AboutIMG} alt="About US" className="w-100" />
          </div>
          <div className="col-md-6">
            <span>Tentang Kami</span>
            <h2>Membangun Struktur yang Bertahan Seumur Hidup</h2>
            <p>
              Membangun struktur yang tahan lama membutuhkan pendekatan menyeluruh
              yang menggabungkan material canggih, desain yang tangguh, pemeliharaan
              rutin, serta praktik berkelanjutan. Dengan memanfaatkan wawasan
              historis dan teknologi modern.
            </p>
            <p>
              Merancang struktur yang mampu bertahan dari waktu ke waktu melibatkan
              perpaduan harmonis antara material mutakhir, desain yang kokoh,
              perawatan berkelanjutan, serta praktik ramah lingkungan. Dengan
              menggabungkan pelajaran dari masa lalu dengan kekuatan teknologi masa kini.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutus;
