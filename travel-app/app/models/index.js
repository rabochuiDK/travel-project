const { Sequelize, DataTypes } = require("sequelize");
const c = require("../config/db.config");
const sequelize = new Sequelize(c.database,c.username,c.password,{
  host:c.host,port:c.port,dialect:c.dialect,pool:c.pool,
  define:{underscored:true},logging:false
});
const db = { sequelize, Sequelize };
const models = {
  Country:"country", Destination:"destination", TourGroup:"tour-group", Tour:"tour",
  PriceList:"price-list", PriceItem:"price-item", Client:"client", Employee:"employee",
  Booking:"booking", BookingItem:"booking-item", Payment:"payment"
};
for (const [name,file] of Object.entries(models)) db[name]=require("./"+file+".model")(sequelize,DataTypes);
require("./references.model")(db);
module.exports=db;
