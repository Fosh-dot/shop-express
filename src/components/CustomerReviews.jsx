import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, BadgeCheck } from "lucide-react";
import "./CustomerReviews.css";

// Replace these demo entries with genuine Shop Express customer reviews.
const reviews = [
  {
    id: 1,
    name: "David M.",
    initial: "C",
    title: "Great shopping experience",
    review:
      "I had a wonderful shopping experience. The product was exactly what I expected, and I would definitely shop here again.",
  },
  {
    id: 2,
    name: "James L.",
    initial: "C",
    title: "Worth every penny",
    review:
      "Really happy with my purchase. The quality was impressive, and the entire experience was smooth.",
  },
  {
    id: 3,
    name: "Sandra H.",
    initial: "C",
    title: "Exactly what I needed",
    review:
      "The product was just what I was looking for. I am pleased with my purchase and would recommend shopping here.",
  },
  {
    id: 4,
    name: "Susan K.",
    initial: "C",
    title: "A lovely experience",
    review:
      "From choosing my product to receiving my order, everything was straightforward. I am happy with my experience.",
  },
  {
    id: 5,
    name: "Robert T.",
    initial: "C",
    title: "Happy with my purchase",
    review:
      "I really enjoyed shopping here. The product met my expectations, and I look forward to shopping again.",
  },
  {
    id: 6,
    name: "Customer Six",
    initial: "C",
    title: "Would shop again",
    review:
      "A pleasant experience overall. I found what I wanted and had a smooth shopping experience.",
  },
];

const CustomerReviews = () => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollCarousel = (direction) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector(".review-card");
    if (!card) return;

    const gap = 20;
    const amount = card.offsetWidth + gap;

    carousel.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector(".review-card");
    if (!card) return;

    const amount = card.offsetWidth + 20;
    const index = Math.round(carousel.scrollLeft / amount);

    setActiveIndex(Math.min(index, reviews.length - 1));
  };

  const scrollToReview = (index) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.querySelector(".review-card");
    if (!card) return;

    carousel.scrollTo({
      left: index * (card.offsetWidth + 20),
      behavior: "smooth",
    });
  };

  return (
    <section className="customer-reviews">
      <div className="reviews-heading">
        <span className="reviews-eyebrow">CUSTOMER EXPERIENCES</span>

        <h2>Why Customers Love Us</h2>

        <p>Real experiences from customers who shop with Shop Express.</p>
      </div>

      <div className="reviews-rating">
        <div className="rating-stars" aria-label="Five stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star}>★</span>
          ))}
        </div>

        <span className="rating-message">Your experience matters to us.</span>
      </div>

      <div className="reviews-carousel-wrapper">
        <button
          className="review-arrow review-arrow-left"
          onClick={() => scrollCarousel(-1)}
          aria-label="Previous reviews"
          type="button"
        >
          <ChevronLeft size={22} />
        </button>

        <div
          className="reviews-carousel"
          ref={carouselRef}
          onScroll={handleScroll}
        >
          {reviews.map((item) => (
            <article className="review-card" key={item.id}>
              <div className="review-stars" aria-label="Five stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star}>★</span>
                ))}
              </div>

              <h3>{item.title}</h3>

              <p className="review-text">"{item.review}"</p>

              <div className="review-customer">
                <div className="review-avatar">{item.initial}</div>

                <div className="review-customer-details">
                  <strong>
                    {item.name}
                    <BadgeCheck size={15} />
                  </strong>

                  <span>Customer review</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          className="review-arrow review-arrow-right"
          onClick={() => scrollCarousel(1)}
          aria-label="Next reviews"
          type="button"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="reviews-pagination">
        {reviews.map((item, index) => (
          <button
            key={item.id}
            className={activeIndex === index ? "active" : ""}
            onClick={() => scrollToReview(index)}
            aria-label={`Go to review ${index + 1}`}
            type="button"
          />
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
