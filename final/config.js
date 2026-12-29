// Personal numbers from roll number FA24-BCS-040
const N = 40;

module.exports = {
  Q: (N % 5) + 3, // most of one product a cart may hold
  T: N * 100, // free shipping from this amount (Rs.)
  SHIPPING: 200,
};
