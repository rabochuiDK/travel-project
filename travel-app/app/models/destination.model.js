module.exports = (s, T) => s.define("Destination", {
  city: { type: T.STRING, allowNull: false },
  country_id: { type: T.INTEGER, allowNull: false }
});
