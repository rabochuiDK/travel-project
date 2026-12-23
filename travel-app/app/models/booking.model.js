module.exports = (s, T) => s.define("Booking", {
  client_id: { type: T.INTEGER, allowNull: false },
  employee_id: { type: T.INTEGER, allowNull: false },
  booked_at: { type: T.DATE, allowNull: false, defaultValue: T.NOW },
  status: { type: T.ENUM("new","paid","cancelled"), allowNull: false, defaultValue: "new" }
});
