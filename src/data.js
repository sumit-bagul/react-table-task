export const users = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@mail.com`,
  phone: "9" + Math.floor(100000000 + Math.random() * 900000000),
  city: ["Mumbai", "Pune", "Delhi", "Chennai"][i % 4],
}));
