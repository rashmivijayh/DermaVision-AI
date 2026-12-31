import React from "react";
import "./Testimonials.css";
import patient1 from "../../assets/patient1.png";
import patient2 from "../../assets/patient2.png";
import patient3 from "../../assets/patient3.png";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "College Student",
    img: patient1,
    review:
      "DermaVision AI helped me identify my skin condition within seconds. The interface is simple, fast and very easy to use."
  },
  {
    name: "Rahul Verma",
    role: "Software Engineer",
    img: patient2,
    review:
      "The prediction was quick and the disease information helped me understand my symptoms before visiting a dermatologist."
  },
  {
    name: "Dr. Meera Nair",
    role: "Dermatologist",
    img: patient3,
    review:
      "AI should support medical professionals, not replace them. DermaVision AI is a promising tool for early skin disease screening."
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials-section" data-aos="fade-up">

      <div className="section-title">

        <span>Testimonials</span>

        <h2>
          What Our <span>Users Say</span>
        </h2>

        <p>
          Thousands of users trust DermaVision AI for fast and intelligent
          skin disease detection.
        </p>

      </div>

      <div className="testimonial-grid">

        {testimonials.map((item, index) => (

          <div className="testimonial-card" key={index}>

            <img
  src={item.img}
  alt={item.name}
  className="user-avatar"
/>

            <p className="review">
              "{item.review}"
            </p>

            <h3>{item.name}</h3>

            <span>{item.role}</span>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Testimonials;