import React, { useEffect, useState } from "react";
import ServiceImg from "../../assets/images/construction1.jpg";

const Services = () => {
  const [services, setSevices] = useState([]);
  const fetchLatestServices = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/get-services`
      );
      const result = await response.json();
      setSevices(result);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLatestServices();
  }, []);
  return (
    <section className="section-9">
      <div className="hero d-flex align-items-center">
        <div className="container">
          <div className="text-left">
            <span>Kualitas, Integritas, Nilai.</span>
            <h1>Layanan</h1>
            <p>
              Kami andal mewujudkan visi menjadi kenyataan melalui pengerjaan
              yang unggul dan presisi.
            </p>
          </div>
        </div>
      </div>
      <section className="section-3 bg-light py-5">
        <div className="container py-5">
          <div className="section-header text-center">
            <span>Layanan Kami</span>
            <h2>Layanan Konstruksi Kami</h2>
            <p>
              Kami menyediakan beragam layanan konstruksi untuk kebutuhan
              residensial, komersial, hingga industri.
            </p>
          </div>
          <div className="row pt-4">
            {services &&
              services.map((service) => {
                return (
                  <div className="col-md-4 col-lg-4" key={service.id}>
                    <div className="item">
                      <div className="service-image">
                        <img
                          src={`${
                            import.meta.env.VITE_FILE_URL
                          }/uploads/services/small/${service.image}`}
                          alt={service?.title || "Layanan"}
                          loading="lazy"
                          className="w-100"
                        />
                      </div>
                      <div className="service-body">
                        <div className="service-title">
                          <h3>{service.title}</h3>
                        </div>
                        <div className="service-content">
                          <p>{service.short_desc}</p>
                        </div>
                        <a
                          href={`/services/${service.id}`}
                          className="btn btn-primary small-btn"
                        >
                          Selengkapnya
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
    </section>
  );
};

export default Services;
