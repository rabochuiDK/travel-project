module.exports = (s, T) => s.define("BookingItem", {
  booking_id: { type: T.INTEGER, allowNull: false },
  tour_id: { type: T.INTEGER, allowNull: false },
  quantity: { type: T.INTEGER, allowNull: false, validate: { min: 1 } },
  unit_price: { type: T.DECIMAL(12,2), allowNull: false, validate: { min: 0 } }
}, { indexes: [{ unique: true, fields: ["booking_id","tour_id"] }] });
