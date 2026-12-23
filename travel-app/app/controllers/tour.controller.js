const db=require("../models");
const {QueryTypes}=require("sequelize");
const queries={
  groupname:'SELECT g.name FROM tour_groups g JOIN tours t ON t.group_id=g.id WHERE t.id=:id',
  group:'SELECT g.* FROM tour_groups g JOIN tours t ON t.group_id=g.id WHERE t.id=:id',
  destination:'SELECT d.* FROM destinations d JOIN tours t ON t.destination_id=d.id WHERE t.id=:id',
  country:'SELECT c.* FROM countries c JOIN destinations d ON d.country_id=c.id JOIN tours t ON t.destination_id=d.id WHERE t.id=:id',
  prices:'SELECT p.* FROM price_items p WHERE p.tour_id=:id',
  bookings:'SELECT b.* FROM bookings b JOIN booking_items i ON i.booking_id=b.id WHERE i.tour_id=:id'
};
exports.raw = name => async (req,res) => {
  const id=Number(req.params.id);
  if(!Number.isSafeInteger(id)||id<1) return res.status(400).json({error:"Некорректный id"});
  try {
    const model={group:db.TourGroup,destination:db.Destination,country:db.Country,prices:db.PriceItem,bookings:db.Booking}[name];
    const rows=await db.sequelize.query(queries[name],{replacements:{id},type:QueryTypes.SELECT,...(model?{model,mapToModel:true}:{})});
    res.json(rows);
  } catch(e){res.status(500).json({error:e.message});}
};
