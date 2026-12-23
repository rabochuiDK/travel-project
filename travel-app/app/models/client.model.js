module.exports = (s, T) => s.define("Client", {
  full_name: { type: T.STRING, allowNull: false },
  email: { type: T.STRING, unique: true },
  phone: { type: T.STRING, allowNull: false }
});
