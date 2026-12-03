import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaTruck, FaThumbsUp, FaTimes } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "../component/ui/about.css";

const FALLBACK = "https://placehold.co/500x500/f4f4f4/999999?text=No+Image";

const EVENTS = [
  {
    id: 1,
    icon: <FaSearch />,
    title: "Icon block with text",
    to: "/collection",
    text: "We think about the convenience of your choice. Our products are supplied with star rating that should help hesitant buyers to take a decision. What's more, you can search our site if you know exactly what you are looking for or use a bunch of different filters that will considerably save your time and efforts.",
  },
  {
    id: 2,
    icon: <FaTruck />,
    title: "Delivery to all regions",
    to: "/account",
    text: "We deliver our goods worldwide. No matter where you live, your order will be shipped in time and delivered right to your door or to any other location you have stated. The packages are handled with utmost care, so the ordered products will be handed to you safe and sound, just like you expect them to be.",
  },
  {
    id: 3,
    icon: <FaThumbsUp />,
    title: "The highest quality of products",
    to: "/blog",
    text: "We guarantee the highest quality of the products we sell. Several decades of successful operation and millions of happy customers let us feel certain about that. Besides, all items we sell pass thorough quality control, so no characteristics mismatch can escape the eye of our professionals.",
  },
];

const TEAM = [
  {
    id: 1,
    name: "John Doe",
    role: "Senior salesman",
    text: "Senior salesman with 15 years of experience. He knows everything about the products he offers.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhiUH8TpGrTJSrWM0VmGAwMVTCoszy1zRvuubLL7tTFQ&s",
  },
  {
    id: 2,
    name: "Jessica Priston",
    role: "Shop assistant",
    text: "Mega positive shop assistant always ready to help you make the right choice and charm you with a smile.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhiUH8TpGrTJSrWM0VmGAwMVTCoszy1zRvuubLL7tTFQ&s",
  },
  {
    id: 3,
    name: "Sam Kromstain",
    role: "Wholesale manager",
    text: "Wholesale manager. Contact him if you want to buy a batch of the products offered at our store.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhiUH8TpGrTJSrWM0VmGAwMVTCoszy1zRvuubLL7tTFQ&s",
  },
  {
    id: 4,
    name: "Edna Barton",
    role: "Quality control manager",
    text: "Quality control manager. Her mission is to check the products we ship and settle quality issues if any.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhiUH8TpGrTJSrWM0VmGAwMVTCoszy1zRvuubLL7tTFQ&s",
  },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Mary Taba",
    text: "Guys, you rock! Made a purchase at your store recently. The order has been shipped and delivered on time. The quality is superb! The price is quite reasonable. Told all my friends about your excellent service and the variety of choice. I think I'll be your loyal customer in future as well. I wish your store many more years of prosperity.",
  },
  {
    id: 2,
    name: "Virginia Ubert",
    text: "Thank you again and again! I have experienced the fastest support ever. My order arrived on my door step the following day. Your team is always, friendly and very helpful. You managed to exceed my expectations!",
  },
];

function Section({ title, children }) {
  return (
    <section className="ab-section">
      <h6 className="ab-heading">{title}</h6>
      {children}
    </section>
  );
}

export default function About() {
  const [member, setMember] = useState(null); // click par modal khule

  const openMember = (m) => setMember(m);
  const closeMember = () => setMember(null);

  // Esc dabavo to modal band thay
  useEffect(() => {
    if (!member) return;
    const onKey = (e) => e.key === "Escape" && closeMember();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [member]);

  return (
    <div className="container py-4 ab">
      <h6 className="ab-title text-center text-uppercase">About us</h6>

      {/* INTRO */}
      <Section title="Catering to your requirements, handling your needs with care">
        <p className="ab-text">
          Our store is more than just another average online retailer. We sell
          not only top quality products, but give our customers a positive
          online shopping experience. Forget about struggling to do everything
          at once: taking care of the family, running your business, walking
          your dog, cleaning the house, doing the shopping, etc. Purchase the
          goods you need every day or just like in a few clicks or taps,
          depending on the device you use to access the Internet. We work to
          make your life more enjoyable.
        </p>
      </Section>

      {/* STORE EVENTS */}
      <Section title="Store events">
        <div className="row text-center">
          {EVENTS.map((e) => (
            <div className="col-md-4 mb-4" key={e.id}>
              <Link to={e.to} className="ab-event d-block">
                <span className="ab-circle">{e.icon}</span>
                <div className="ab-event-title">{e.title}</div>
              </Link>
              <p className="ab-text mt-3">{e.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* OUR TEAM */}
      <Section title="Our team">
        <div className="row">
          {TEAM.map((m) => (
            <div className="col-6 col-md-3 mb-4" key={m.id}>
              <div
                className="ab-member"
                role="button"
                tabIndex={0}
                onClick={() => openMember(m)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openMember(m);
                  }
                }}
              >
                <div className="ab-photo">
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK;
                    }}
                  />
                </div>
                <div className="ab-member-name">{m.name}</div>
              </div>
              <p className="ab-text mt-2">{m.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section title="Testimonials">
        {TESTIMONIALS.map((t) => (
          <blockquote className="ab-quote" key={t.id}>
            <p className="ab-text mb-1">{t.text}</p>
            <strong className="ab-author">— {t.name}</strong>
          </blockquote>
        ))}
      </Section>

      {/* MEMBER MODAL */}
      {member && (
        <>
          <div className="modal-backdrop fade show" onClick={closeMember} />
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            onClick={closeMember}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content ab-modal">
                <button
                  type="button"
                  className="ab-modal-close"
                  aria-label="Close"
                  onClick={closeMember}
                >
                  <FaTimes />
                </button>
                <img
                  src={member.image}
                  alt={member.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK;
                  }}
                />
                <div className="p-3">
                  <h6 className="mb-1">{member.name}</h6>
                  <small className="text-muted d-block mb-2">{member.role}</small>
                  <p className="ab-text mb-0">{member.text}</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}