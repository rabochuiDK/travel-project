const express=require("express");
const db=require("../models");
const crud=require("../controllers/crud.controller");
const tour=require("../controllers/tour.controller");
const router=express.Router();
const resources={countries:"Country",destinations:"Destination","tour-groups":"TourGroup",tours:"Tour",
  "price-lists":"PriceList","price-items":"PriceItem",clients:"Client",employees:"Employee",
  bookings:"Booking","booking-items":"BookingItem",payments:"Payment"};
for(const name of ["groupname","group","destination","country","prices","bookings"])
  router.get("/tours/:id/"+name,tour.raw(name));
for(const [path,model] of Object.entries(resources)) {
  const c=crud(db[model]);
  router.route("/"+path).get(c.findAll).post(c.create).delete(c.deleteAll);
  router.route("/"+path+"/:id").get(c.findOne).put(c.update).delete(c.delete);
}
module.exports={router,resources};
