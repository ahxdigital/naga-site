import { useState } from "react";
import { formatPrice, groupByCategory, numberToWord } from "../menu";
import { useBasket } from "../BasketContext";
import OptionsModal from "./OptionsModal";

// How many dishes to preview per category before the "browse full menu" button.
const PREVIEW_LIMIT = 8;

// "Sixteen categories, freshly made" — the full menu section.
//
// This pulls LIVE data from the menu API (passed in as `menu`): real category
// names, dish names, descriptions and prices. Clicking a tab switches which
// category is shown. The + button adds a dish straight to the basket, or opens
// the options picker for dishes that have options.
function FullMenu({ menu }) {
  const { addDish } = useBasket();

  // When set, the options picker is open for this dish.
  const [optionsDish, setOptionsDish] = useState(null);

  const categories = groupByCategory(menu);
  const categoryNames = Object.keys(categories);

  // Which tab is selected — defaults to the first real category.
  const [activeCategory, setActiveCategory] = useState(categoryNames[0]);

  const dishes = (categories[activeCategory] || []).slice(0, PREVIEW_LIMIT);

  // Dishes with options open the picker; the rest add straight away.
  function handleAdd(dish) {
    if (dish.has_options) {
      setOptionsDish(dish);
    } else {
      addDish(dish);
    }
  }

  return (
    <section className="fullmenu">
      <div className="container">
        <div className="section-label">The full menu</div>
        <h2 className="section-title">
          {numberToWord(categoryNames.length)} categories, freshly made
        </h2>

        {/* Category tabs (real category names from the API) */}
        <div className="menu-tabs">
          {categoryNames.map((name) => (
            <button
              type="button"
              key={name}
              className={
                name === activeCategory ? "menu-tab active" : "menu-tab"
              }
              onClick={() => setActiveCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Two-column list of dishes for the selected category */}
        <div className="menu-grid">
          {dishes.map((dish) => (
            <div className="menu-item" key={dish.id}>
              <div className="menu-item-info">
                <div className="menu-item-name">{dish.name}</div>
                {dish.description && (
                  <div className="menu-item-desc">{dish.description}</div>
                )}
              </div>
              <div className="menu-item-right">
                <span className="menu-item-price">
                  {formatPrice(dish.price)}
                </span>
                <button
                  type="button"
                  className="btn-plus"
                  title={
                    dish.has_options ? "Choose options" : "Add to basket"
                  }
                  aria-label={
                    dish.has_options
                      ? `Choose options for ${dish.name}`
                      : `Add ${dish.name} to basket`
                  }
                  onClick={() => handleAdd(dish)}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="menu-more">
          <button type="button" className="btn btn-outline">
            Browse the full menu — {categoryNames.length} categories →
          </button>
        </div>
      </div>

      {optionsDish && (
        <OptionsModal
          dish={optionsDish}
          onClose={() => setOptionsDish(null)}
        />
      )}
    </section>
  );
}

export default FullMenu;
