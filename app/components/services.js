const services = [
{
number: "01",
title: "Web Design",
description: "We create modern, attractive and user-friendly website designs."
},
{
number: "02",
title: "Web Development",
description: "We build fast, responsive and powerful web applications."
},
{
number: "03",
title: "Branding",
description: "We create unique brand identities that make businesses stand out."
},
{
number: "04",
title: "UI/UX Design",
description: "We design smooth digital experiences focused on user satisfaction."
}
];

export default function Services() {
return (
<section className="services" id="services">
<p className="tagline">WHAT WE DO</p>
<h2>Our Services</h2>

  <div className="service-grid">
    {services.map((service) => (
      <div className="card" key={service.number}>
        <span>{service.number}</span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    ))}
  </div>
</section>

);
}