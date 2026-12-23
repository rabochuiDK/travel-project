require("dotenv").config();
const express=require("express");
const cors=require("cors");
const swagger=require("swagger-ui-express");
const db=require("./app/models");
const {router}=require("./app/routes");
const spec=require("./app/swagger");
const app=express();
app.use(cors({origin:"http://localhost:8081"}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.get("/",(req,res)=>res.json({message:"Турагентство"}));
app.get("/openapi.json",(req,res)=>res.json(spec));
app.use("/api",router);
app.use("/api-docs",swagger.serve,swagger.setup(spec));
async function start(){
  await db.sequelize.authenticate();
  await db.sequelize.sync();
  if(process.env.SEED_DEMO==="true") await require("./app/seed")(db);
  const port=Number(process.env.PORT||8080);
  return app.listen(port,"0.0.0.0",()=>console.log("Server is running on port "+port));
}
if(require.main===module) start().catch(e=>{console.error(e.message);process.exitCode=1;});
module.exports={app,start};
