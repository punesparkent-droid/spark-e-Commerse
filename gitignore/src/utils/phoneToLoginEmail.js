export const phoneToLoginEmail = (phone) => {
  const p = (phone || "").replace(/\s/g, "");
  return `${p}@spark.local`.toLowerCase();
};
