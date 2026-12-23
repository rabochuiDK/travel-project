module.exports = (s, T) => s.define("PriceItem", {
  price_list_id: { type: T.INTEGER, allowNull: false },
  tour_id: { type: T.INTEGER, allowNull: false },
  price: { type: T.DECIMAL(12,2), allowNull: false, validate: { min: 0 } }
}, { indexes: [{ unique: true, fields: ["price_list_id","tour_id"] }] });
