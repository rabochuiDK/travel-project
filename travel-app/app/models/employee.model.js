module.exports = (s, T) => s.define("Employee", {
  full_name: { type: T.STRING, allowNull: false },
  manager_id: { type: T.INTEGER, allowNull: true }
});
