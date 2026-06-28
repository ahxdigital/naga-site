import { useEffect } from "react";
import { useBasket } from "../BasketContext";
import { formatPrice } from "../menu";

// The basket page. Shows the live basket lines with − / + controls, an
// "Add more items" link back to the menu, the totals, and a checkout button.
//
// `onBackToMenu` switches the app back to the landing page.
function Basket({ shop, onBackToMenu }) {
  const { basket, total, changeQuantity, removeFromBasket } = useBasket();

  // Start at the top of the page when the basket opens.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // The − button: drop quantity by one, or remove the line if it would hit 0.
  function decrease(line) {
    if (line.quantity <= 1) {
      removeFromBasket(line.id);
    } else {
      changeQuantity(line.id, line.quantity - 1);
    }
  }

  // The + button: one more of this line.
  function increase(line) {
    changeQuantity(line.id, line.quantity + 1);
  }

  return (
    <div className="basket-page">
      <header className="basket-header container-narrow">
        <button type="button" className="basket-back" onClick={onBackToMenu}>
          ← Back to menu
        </button>
        <span className="brand-name">NAGA</span>
      </header>

      <main className="container-narrow">
        <h1 className="basket-title">Your basket</h1>
        <p className="basket-subtitle">{shop.name} · Horsford</p>

        {basket.length === 0 ? (
          <div className="basket-empty">
            <p>Your basket is empty.</p>
            <button type="button" className="add-more" onClick={onBackToMenu}>
              + Add more items
            </button>
          </div>
        ) : (
          <>
            <div className="basket-lines">
              {basket.map((line) => (
                <div className="basket-line" key={line.id}>
                  <div className="basket-line-info">
                    <div className="basket-line-name">{line.name}</div>
                    {line.options.length > 0 && (
                      <div className="basket-line-options">
                        {line.options.map((option) => option.name).join(" · ")}
                      </div>
                    )}
                  </div>

                  <div className="qty">
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => decrease(line)}
                      aria-label={`Reduce quantity of ${line.name}`}
                    >
                      −
                    </button>
                    <span className="qty-num">{line.quantity}</span>
                    <button
                      type="button"
                      className="qty-btn"
                      onClick={() => increase(line)}
                      aria-label={`Increase quantity of ${line.name}`}
                    >
                      +
                    </button>
                  </div>

                  <div className="basket-line-price">
                    {formatPrice(line.unitPrice)}
                  </div>
                </div>
              ))}
            </div>

            <button type="button" className="add-more" onClick={onBackToMenu}>
              + Add more items
            </button>

            <div className="basket-totals">
              <div className="totals-row">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="totals-row">
                <span>Delivery</span>
                <span className="totals-free">Free</span>
              </div>
              <div className="totals-row totals-grand">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button type="button" className="btn btn-red checkout-btn">
              Checkout securely →
            </button>

            <p className="basket-foot">
              You&apos;ll complete payment with our ordering partner wotFood.
              <br />
              Your order prints directly in the Naga kitchen.
            </p>
          </>
        )}
      </main>
    </div>
  );
}

export default Basket;
