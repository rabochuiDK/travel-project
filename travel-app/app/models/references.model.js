module.exports = db => {
  const many = (a,b,key,alias,back) => {
    a.hasMany(b,{foreignKey:key,as:alias,onDelete:"RESTRICT",onUpdate:"CASCADE"});
    b.belongsTo(a,{foreignKey:key,as:back,onDelete:"RESTRICT",onUpdate:"CASCADE"});
  };
  many(db.Country,db.Destination,"country_id","destinations","country");
  many(db.TourGroup,db.TourGroup,"parent_id","children","parent");
  many(db.TourGroup,db.Tour,"group_id","tours","group");
  many(db.Destination,db.Tour,"destination_id","tours","destination");
  many(db.PriceList,db.PriceItem,"price_list_id","items","priceList");
  many(db.Tour,db.PriceItem,"tour_id","prices","tour");
  many(db.Client,db.Booking,"client_id","bookings","client");
  many(db.Employee,db.Employee,"manager_id","reports","manager");
  many(db.Employee,db.Booking,"employee_id","bookings","employee");
  many(db.Booking,db.BookingItem,"booking_id","items","booking");
  many(db.Tour,db.BookingItem,"tour_id","bookingItems","tour");
  many(db.Booking,db.Payment,"booking_id","payments","booking");
};
