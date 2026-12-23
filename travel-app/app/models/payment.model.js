module.exports = (s, T) => s.define("Payment", {
  booking_id: { type: T.INTEGER, allowNull: false },
  amount: { type: T.DECIMAL(12,2), allowNull: false, validate: { min: 0 } },
  paid_at: { type: T.DATE, allowNull: false, defaultValue: T.NOW }
});
