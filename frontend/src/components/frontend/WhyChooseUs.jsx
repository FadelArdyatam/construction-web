import React from "react";
import Icon1 from "../../assets/images/icon-1.svg";
import Icon2 from "../../assets/images/icon-2.svg";
import Icon3 from "../../assets/images/icon-3.svg";

const WhyChooseUs = () => {
  return (
    <section className="section-4">
      <div className="container py-5">
        <div className="section-header text-center">
          <span>Mengapa Memilih Kami</span>
          <h2>Temukan beragam keunggulan layanan kami.</h2>
          <p>
            Dibangun melalui kolaborasi erat dengan klien dan mitra, pendekatan
            kami menggabungkan keahlian industri,
            <br /> pengalaman bertahun-tahun, inovasi, dan fleksibilitas untuk
            senantiasa menghadirkan hasil terbaik.
          </p>
        </div>
        <div className="row pt-4">
          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <div className="card-icon">
                <img src={Icon1} alt="" />
              </div>
              <div className="card-title mt-3">
                <h3>Solusi Mutakhir</h3>
                <p>
                  Langkah kecil berdampak besar. Dimulai dari komitmen tiap
                  anggota tim untuk praktik kerja aman setiap hari,
                  memastikan semua kembali pulang dengan selamat.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <div className="card-icon">
                <img src={Icon2} alt="" />
              </div>
              <div className="card-title mt-3">
                <h3>Tim Andal & Terkurasi</h3>
                <p>
                  Tenaga ahli berpengalaman dengan proses pengawasan berlapis
                  agar kualitas eksekusi konsisten dan terpercaya.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <div className="card-icon">
                <img src={Icon3} alt="" />
              </div>
              <div className="card-title mt-3">
                <h3>Transparan & Tepat Waktu</h3>
                <p>
                  Estimasi jelas, komunikasi terbuka, dan komitmen timeline
                  sehingga proyek berjalan efektif tanpa kejutan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
