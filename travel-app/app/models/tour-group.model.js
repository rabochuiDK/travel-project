module.exports = (s, T) => s.define("TourGroup", {
  name: { type: T.STRING, allowNull: false },
  parent_id: { type: T.INTEGER, allowNull: true }
});
