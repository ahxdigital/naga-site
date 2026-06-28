// The dark band under the hero: four short selling points, each with a small
// grey line of subtext. These are fixed marketing lines (not API data).
const features = [
  { title: "Freshly cooked to order", sub: "Nothing sits under a heat lamp" },
  { title: "Free local delivery", sub: "Around 60 minutes to your door" },
  { title: "Collection in 30 min", sub: "Call ahead on 01603 710010" },
  { title: "Pay securely online", sub: "Card payments powered by Stripe" },
];

function FeatureStrip() {
  return (
    <section className="feature-strip">
      <div className="container">
        {features.map((feature) => (
          <div className="feature" key={feature.title}>
            <div className="feature-title">{feature.title}</div>
            <div className="feature-sub">{feature.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeatureStrip;
