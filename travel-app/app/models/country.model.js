module.exports = (s, T) => s.define("Country", {
  name: { type: T.STRING, allowNull: false, unique: true }
});
