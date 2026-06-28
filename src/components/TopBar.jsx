import { useBasket } from "../BasketContext";
import { formatPrice } from "../menu";

// The top navigation bar: brand on the left, nav links in the middle,
// basket button on the right (live count + total). Clicking the basket button
// opens the basket page via `onOpenBasket`.
function TopBar({ onOpenBasket }) {
  const { count, total } = useBasket();

  // "Basket · £0.00" when empty; "Basket (3) · £9.15" once items are added.
  const basketLabel = `Basket${count > 0 ? ` (${count})` : ""} · ${formatPrice(
    total
  )}`;

  return (
    <header className="topbar container">
      <div className="brand">
        <span className="brand-name">NAGA</span>
        <span className="brand-tag">INDIAN &amp; BANGLADESHI</span>
      </div>

      <nav className="nav">
        <a href="#menu">Menu</a>
        <a href="#set-meals">Set Meals</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <button
        type="button"
        className="btn btn-red btn-basket"
        onClick={onOpenBasket}
      >
        {basketLabel}
      </button>
    </header>
  );
}

export default TopBar;
