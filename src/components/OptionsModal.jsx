import { useEffect, useState } from "react";
import { fetchItemOptions } from "../api";
import { groupOptions } from "../options";
import { optionsTotal } from "../basket";
import { formatPrice } from "../menu";
import { useBasket } from "../BasketContext";

// The options picker popup for a single dish.
//
// - "pick-one" groups (e.g. Size) render as radio buttons with a required
//   default (the first option), so exactly one is always chosen.
// - "pick-many" groups (e.g. Toppings) render as checkboxes (optional).
//
// On Add it builds the chosen option objects and hands them to the tested
// basket logic, which prices them (base + options) and keeps different option
// combinations as separate lines.
function OptionsModal({ dish, onClose }) {
  const { addDish } = useBasket();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // selected[groupTitle] = an option id (pick-one) or array of ids (pick-many)
  const [selected, setSelected] = useState({});

  // Fetch this dish's options when the popup opens.
  useEffect(() => {
    let active = true;
    fetchItemOptions(dish.id)
      .then((rows) => {
        if (!active) return;
        const grouped = groupOptions(rows);

        // Set sensible defaults: pick-one -> its first option; pick-many -> none.
        const defaults = {};
        for (const group of grouped) {
          defaults[group.title] =
            group.kind === "pick-one" ? group.options[0].id : [];
        }

        setGroups(grouped);
        setSelected(defaults);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dish.id]);

  // Close on the Escape key.
  useEffect(() => {
    function onKey(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  function pickOne(title, optionId) {
    setSelected((current) => ({ ...current, [title]: optionId }));
  }

  function toggleMany(title, optionId) {
    setSelected((current) => {
      const chosen = current[title] || [];
      const next = chosen.includes(optionId)
        ? chosen.filter((id) => id !== optionId)
        : [...chosen, optionId];
      return { ...current, [title]: next };
    });
  }

  // Turn the current selection into the actual chosen option objects.
  function chosenOptions() {
    const chosen = [];
    for (const group of groups) {
      if (group.kind === "pick-one") {
        const opt = group.options.find((o) => o.id === selected[group.title]);
        if (opt) chosen.push(opt);
      } else {
        const ids = selected[group.title] || [];
        for (const opt of group.options) {
          if (ids.includes(opt.id)) chosen.push(opt);
        }
      }
    }
    return chosen;
  }

  const chosen = chosenOptions();
  const unitPrice = dish.price + optionsTotal(chosen);

  function handleAdd() {
    addDish(dish, chosen);
    onClose();
  }

  // Shows "+£1.50" next to an option (nothing when it adds nothing).
  function extra(price) {
    return price > 0 ? `+${formatPrice(price)}` : "";
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-label={`Choose options for ${dish.name}`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-head">
          <h2 className="modal-title">{dish.name}</h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          {loading && <p>Loading options…</p>}
          {error && <p>Sorry, options could not be loaded: {error}</p>}

          {!loading &&
            !error &&
            groups.map((group) => (
              <div className="opt-group" key={group.title}>
                <div className="opt-group-title">
                  {group.title}
                  <span className="opt-group-hint">
                    {group.kind === "pick-one" ? "Choose one" : "Optional"}
                  </span>
                </div>

                {group.options.map((opt) => {
                  const isPickOne = group.kind === "pick-one";
                  const checked = isPickOne
                    ? selected[group.title] === opt.id
                    : (selected[group.title] || []).includes(opt.id);

                  return (
                    <label className="opt-row" key={opt.id}>
                      <span className="opt-left">
                        <input
                          type={isPickOne ? "radio" : "checkbox"}
                          name={group.title}
                          checked={checked}
                          onChange={() =>
                            isPickOne
                              ? pickOne(group.title, opt.id)
                              : toggleMany(group.title, opt.id)
                          }
                        />
                        <span className="opt-name">{opt.name}</span>
                      </span>
                      <span className="opt-price">{extra(opt.price)}</span>
                    </label>
                  );
                })}
              </div>
            ))}
        </div>

        <div className="modal-foot">
          <button
            type="button"
            className="btn btn-red modal-add"
            onClick={handleAdd}
            disabled={loading || !!error}
          >
            Add to basket · {formatPrice(unitPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OptionsModal;
