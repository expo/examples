export const handbook = [
  {
    id: 1,
    title: "Returns and refunds",
    text: "Bring your receipt to return an item within 30 days. We refund the original payment method.",
  },
  {
    id: 2,
    title: "Delivery",
    text: "Standard delivery takes two business days. Order before noon for next-day delivery.",
  },
  {
    id: 3,
    title: "Store pickup",
    text: "Bring the order number to the pickup counter after you get the ready email.",
  },
];

function words(text) {
  return new Set(text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
}

export function findSection(text) {
  const query = words(text);
  let best = null;
  let bestScore = 0;
  for (const section of handbook) {
    const title = words(section.title);
    const body = words(section.text);
    let score = 0;
    for (const word of query) {
      if (title.has(word)) score += 2;
      if (body.has(word)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = section;
    }
  }
  return best;
}
