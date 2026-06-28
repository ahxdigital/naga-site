import { useBasket } from "../BasketContext";
import { formatPrice } from "../menu";

// "Our signature Naga dishes" — three featured cards.
//
// This is a hand-picked marketing selection with its own photos, so the
// content here is fixed placeholder data (not pulled from the menu API).
// Prices are kept in PENCE (like the real API) so they flow through the same
// tested basket logic. None of these have options.
const signatureDishes = [
  {
    id: "sig-chicken-tikka-naga",
    name: "Chicken Tikka Naga",
    hot: true,
    description: "Charred tikka in a fierce naga chilli sauce",
    price: 980,
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "sig-tandoori-mix",
    name: "Tandoori Mix",
    hot: false,
    description: "Tandoori chicken, lamb tikka & seekh kebab",
    price: 1070,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "sig-lamb-tikka-biryani",
    name: "Lamb Tikka Biryani",
    hot: false,
    description: "Saffron basmati, slow-cooked lamb tikka",
    price: 1150,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  },
];

function SignatureDishes() {
  const { addDish } = useBasket();

  return (
    <section className="signature">
      <div className="container">
        <div className="signature-head">
          <div>
            <div className="section-label">
              Named after the world&apos;s hottest chilli
            </div>
            <h2 className="section-title">Our signature Naga dishes</h2>
          </div>
          <p className="signature-note">
            Cooked with the naga morich — bold Bangladeshi heat, balanced with
            citrus.
          </p>
        </div>

        <div className="dish-cards">
          {signatureDishes.map((dish) => (
            <article className="dish-card" key={dish.id}>
              <img className="dish-card-img" src={dish.image} alt={dish.name} />
              <div className="dish-card-body">
                <div className="dish-card-name-row">
                  <span className="dish-card-name">{dish.name}</span>
                  {dish.hot && <span className="badge-hot">Extra Hot</span>}
                </div>
                <p className="dish-card-desc">{dish.description}</p>
                <div className="dish-card-foot">
                  <span className="dish-card-price">
                    {formatPrice(dish.price)}
                  </span>
                  <button
                    type="button"
                    className="btn-add"
                    onClick={() => addDish(dish)}
                  >
                    Add +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SignatureDishes;
