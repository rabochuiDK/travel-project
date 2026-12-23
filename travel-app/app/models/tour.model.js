module.exports = (s, T) => s.define("Tour", {
  title: { type: T.STRING, allowNull: false },
  days: { type: T.INTEGER, allowNull: false, validate: { min: 1 } },
  destination_id: { type: T.INTEGER, allowNull: false },
  group_id: { type: T.INTEGER, allowNull: false }
});
