module.exports = (s, T) => s.define("PriceList", {
  valid_on: { type: T.DATEONLY, allowNull: false, unique: true }
});
