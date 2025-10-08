export function detectEntities(text: string) {
  const entities: { type: string; value: string; risk: "high" | "medium" | "low" }[] = [];
  const btc = text.match(/\b(?:bc1|[13])[a-zA-HJ-NP-Z0-9]{25,39}\b/gi);
  if (btc) btc.forEach(v => entities.push({ type: "BTC", value: v, risk: "high" }));
  const eth = text.match(/\b0x[a-fA-F0-9]{40}\b/g);
  if (eth) eth.forEach(v => entities.push({ type: "ETH", value: v, risk: "medium" }));
  const uae = text.match(/\+971[0-9]{7,9}\b/g);
  if (uae) uae.forEach(v => entities.push({ type: "UAE_Phone", value: v, risk: "medium" }));
  const proton = text.match(/[a-zA-Z0-9._%+-]+@(?:protonmail\.com|pm\.me)\b/g);
  if (proton) proton.forEach(v => entities.push({ type: "ProtonMail", value: v, risk: "medium" }));
  return entities;
}

export function colorForRisk(risk: string): string {
  switch (risk) {
    case "high": return "#FF4655";
    case "medium": return "#FFC300";
    default: return "#5BC0BE";
  }
}
