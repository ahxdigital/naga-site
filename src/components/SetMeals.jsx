// "Set meals from £16.95" — the red promo banner.
// Fixed marketing content; the button is visual only for now.
function SetMeals() {
  return (
    <section className="setmeals">
      <div className="container">
        <div className="setmeals-banner">
          <div>
            <div className="setmeals-label">Takeaway night, sorted</div>
            <h2 className="setmeals-title">Set meals from £16.95</h2>
            <p className="setmeals-line">
              Meal for One £16.95 &nbsp;·&nbsp; Meal for Two £25.95
            </p>
            <p className="setmeals-sub">
              A starter, mains, rice and nan — chosen by the chef.
            </p>
          </div>
          <button type="button" className="btn btn-white">
            Order a set meal
          </button>
        </div>
      </div>
    </section>
  );
}

export default SetMeals;
