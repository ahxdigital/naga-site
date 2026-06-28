// ---------------------------------------------------------------------------
// Helper for the item-extra-options data.
//
// The API returns one flat list of option rows, each tagged with a `title`
// (the group, e.g. "Size") and an `option_kind` ("pick-one" or "pick-many").
// This turns that flat list into ordered groups the picker can render:
//
//   [
//     { title: "Size",     kind: "pick-one",  options: [ {…}, {…} ] },
//     { title: "Toppings", kind: "pick-many", options: [ {…}, {…} ] },
//   ]
// ---------------------------------------------------------------------------

export function groupOptions(rows) {
  const groups = [];
  const byTitle = {};

  for (const row of rows) {
    if (!byTitle[row.title]) {
      const group = { title: row.title, kind: row.option_kind, options: [] };
      byTitle[row.title] = group;
      groups.push(group); // keep the order the groups first appear in
    }
    byTitle[row.title].options.push(row);
  }

  return groups;
}
