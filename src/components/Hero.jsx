// The hero section: headline, description, action buttons and tags on the
// left; the food photo with a small price card on the right.
//
// It receives `shop` (from the API) so the shop name can come from real data.
function Hero({ shop }) {
  // Fall back to the brand name if the API hasn't provided one.
  const shopName = shop?.name || "Naga Indian & Bangladeshi Takeaway";

  return (
    <section className="hero container">
      <div className="hero-text">
        <span className="rating-pill">
          <span className="star">★</span> 4.7 · Horsford&apos;s favourite curry
          house
        </span>

        <h1 className="hero-title">
          Proper Naga heat,
          <br />
          straight from the karahi
        </h1>

        <p className="hero-desc">
          Order direct from {shopName} in Horsford. Freshly cooked to order,
          collection in 30 minutes — delivery is free.
        </p>

        <div className="hero-actions">
          <a href="#order" className="btn btn-red">
            Order now
          </a>
          <a href="#menu" className="btn btn-outline">
            View menu
          </a>
        </div>

        <div className="hero-tags">
          <span className="tag">
            <span className="dot"></span> Open today 17:00 – 22:00
          </span>
          <span className="tag">Free delivery</span>
          <span className="tag">Collection 30 min</span>
        </div>
      </div>

      <div className="hero-media">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80"
          alt="Freshly cooked Naga curry in a karahi"
        />
        <div className="price-card">
          <div className="pc-name">Chicken Tikka Naga</div>
          <div className="pc-sub">Signature dish · £9.80</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
