// Original Expo implementation of OpenIntake's product -> quantity -> snapshot workflow.
// Reference: https://github.com/Eason556-dev/openintake (MIT).
export function supplementLabelError(label) {
  if (!label.name.trim() || !label.serving.trim())
    return "Enter a product name and the serving definition from its label.";
  for (const [key, max] of Object.entries({ kcal: 10000, protein: 500 })) {
    const value = String(label[key]).trim();
    if (
      !value ||
      !Number.isFinite(Number(value)) ||
      Number(value) < 0 ||
      Number(value) > max
    )
      return "Enter label calories (0–10000) and protein (0–500g) per serving. Enter 0 only when known.";
  }
  return "";
}

export function supplementIntake(product, servings, time) {
  const quantity = Number(servings);
  if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 100)
    throw new Error("Enter servings taken greater than 0 and at most 100.");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))
    throw new Error("Enter the time taken in 24-hour format, e.g. 18:30.");
  const error = supplementLabelError(product);
  if (error) throw new Error(error);
  return {
    kind: "supplement",
    productId: product.id,
    name: product.name,
    serving: product.serving,
    servings: quantity,
    time,
    kcal: Number(product.kcal) * quantity,
    protein: Number(product.protein) * quantity,
  };
}
