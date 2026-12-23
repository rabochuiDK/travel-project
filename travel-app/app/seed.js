module.exports=async db=>{
  await db.sequelize.transaction(async transaction=>{
    const opts={transaction};
    const one=async (model,where,defaults={})=>(await model.findOrCreate({...opts,where,defaults}))[0];
    const country=await one(db.Country,{name:"Турция"});
    const destination=await one(db.Destination,{city:"Анталья",country_id:country.id});
    const group=await one(db.TourGroup,{name:"Пляжные туры"});
    const tour=await one(db.Tour,{title:"Море в Анталье"},{days:7,destination_id:destination.id,group_id:group.id});
    const list=await one(db.PriceList,{valid_on:"2026-01-01"});
    await one(db.PriceItem,{price_list_id:list.id,tour_id:tour.id},{price:65000});
    const client=await one(db.Client,{email:"anna@example.com"},{full_name:"Анна Смирнова",phone:"+70000000001"});
    const employee=await one(db.Employee,{full_name:"Елена Волкова"});
    const booking=await one(db.Booking,{client_id:client.id,employee_id:employee.id},{status:"paid"});
    await one(db.BookingItem,{booking_id:booking.id,tour_id:tour.id},{quantity:2,unit_price:65000});
    await one(db.Payment,{booking_id:booking.id},{amount:130000});
  });
};
