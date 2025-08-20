// Simple AI stub to classify tickets and draft replies

const classify = (text) => {
  let category = "other";
  let confidence = 0.5;

  const lc = text.toLowerCase();
  if (lc.includes("refund") || lc.includes("invoice")) {
    category = "billing";
    confidence = 0.9;
  } else if (lc.includes("error") || lc.includes("bug") || lc.includes("stack")) {
    category = "tech";
    confidence = 0.85;
  } else if (lc.includes("delivery") || lc.includes("shipment") || lc.includes("package")) {
    category = "shipping";
    confidence = 0.88;
  }

  return { predictedCategory: category, confidence };
};

const draftReply = (ticket, articles) => {
  let reply = `Hello, regarding your issue "${ticket.title}", here are some resources:\n`;
  articles.forEach((a, i) => {
    reply += `${i + 1}. ${a.title}\n`;
  });
  reply += `\nIf this resolves your issue, we’ll go ahead and close the ticket.`;

  return {
    draftReply: reply,
    citations: articles.map(a => a._id.toString())
  };
};

module.exports = { classify, draftReply };
