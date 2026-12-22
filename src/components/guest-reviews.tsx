"use client";

type GuestReview = {
  id: string;
  initial: string;
  name: string;
  location: string;
  quote: string;
  date: string;
  image: string;
};

const reviews: GuestReview[] = [
  {
    id: "r1",
    initial: "S",
    name: "SURESH PANT & SUNITA",
    location: "Dhangadhi · Kailali",
    quote:
      "Stopped here for dinner with family. The Local Chicken Khana and fresh gundruk achar tasted just like home.",
    date: "Oct 28, 2026",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "r2",
    initial: "R",
    name: "ROHAN SHRESTHA",
    location: "Kathmandu · Visitor",
    quote:
      "Best Thakali platter in Dhangadhi! Warm hospitality, generous portions, and the mutton curry was unforgettable.",
    date: "Nov 04, 2026",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "r3",
    initial: "B",
    name: "BIKASH BHATTA & FAMILY",
    location: "Mahendranagar · Kanchanpur",
    quote:
      "Such peaceful ambiance and delicious food. The kids loved the momos and we couldn't get enough of the Tandoori.",
    date: "Nov 12, 2026",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "r4",
    initial: "A",
    name: "ANJALI JOSHI & FRIENDS",
    location: "Dhangadhi · Uttar Mukhe Marg",
    quote:
      "Our go-to spot for weekend gatherings. The Bhatmash Sadheko, Mutton Tass, and hot lemon tea never disappoint.",
    date: "Nov 19, 2026",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: "r5",
    initial: "P",
    name: "PRADEEP CHAUDHARY",
    location: "Tikapur · Kailali",
    quote:
      "Authentic Sudurpaschimeli flavors with fast, friendly service. Truly the warmest dining table in town.",
    date: "Dec 02, 2026",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
  },
];

export function GuestReviews() {
  const trackItems = [...reviews, ...reviews];

  return (
    <section className="reviews-section" aria-label="Verified guest reviews">
      <div className="content-container reviews-header">
        <p className="eyebrow">
          <span aria-hidden="true" /> GUEST STORIES · DHANGADHI
        </p>
        <h2>
          Loved by <em>our guests.</em>
        </h2>
      </div>
      <div className="reviews-marquee">
        <div className="reviews-track">
          {trackItems.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              className={`review-card ${index % 2 === 0 ? "tilt-left" : "tilt-right"}`}
            >
              <span className="review-tape" aria-hidden="true" />
              <div className="review-media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={review.image} alt={review.name} loading="lazy" />
                <span className="verified-badge">✓ VERIFIED GUEST</span>
              </div>
              <div className="review-body">
                <div className="review-author">
                  <span className="review-avatar" aria-hidden="true">
                    {review.initial}
                  </span>
                  <div>
                    <h3>{review.name}</h3>
                    <p className="review-location">{review.location}</p>
                  </div>
                </div>
                <p className="review-quote">“{review.quote}”</p>
                <div className="review-footer">
                  <span className="review-date">{review.date}</span>
                  <span className="review-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
