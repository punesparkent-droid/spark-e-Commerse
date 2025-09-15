// src/utils/loginId.js
export const phoneToLoginEmail = (phone) => {
  const p = (phone || "").replace(/\D/g, "");
  return `${p}@spark.local`.toLowerCase();
};

