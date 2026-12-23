const {resources}=require("./routes");
const db=require("./models");
const paths={},schemas={};
const id={name:"id",in:"path",required:true,schema:{type:"integer"}};
const error={description:"Ошибка данных"};
const missing={description:"Запись не найдена"};
function property(attr) {
  const key=attr.type.key;
  if(key==="INTEGER"||key==="BIGINT") return {type:"integer"};
  if(key==="DECIMAL"||key==="FLOAT") return {type:"number"};
  if(key==="BOOLEAN") return {type:"boolean"};
  if(key==="DATE") return {type:"string",format:"date-time"};
  if(key==="DATEONLY") return {type:"string",format:"date"};
  if(key==="ENUM") return {type:"string",enum:attr.values};
  return {type:"string"};
}
const ref=name=>({$ref:"#/components/schemas/"+name});
const json=schema=>({content:{"application/json":{schema}}});
for(const [path,model] of Object.entries(resources)) {
  const attrs=db[model].rawAttributes, props={}, input={}, required=[];
  for(const [name,attr] of Object.entries(attrs)) {
    props[name]=property(attr);
    if(["id","createdAt","updatedAt"].includes(name)) {props[name].readOnly=true;continue;}
    input[name]=property(attr);
    if(attr.allowNull===false && attr.defaultValue===undefined) required.push(name);
  }
  schemas[model]={type:"object",properties:props};
  schemas[model+"Input"]={type:"object",properties:input,...(required.length?{required}:{})};
  schemas[model+"Update"]={type:"object",properties:input};
  const ok={description:"Успешный ответ",...json(ref(model))};
  const list={description:"Список записей",...json({type:"object",properties:{
    count:{type:"integer"},rows:{type:"array",items:ref(model)}}})};
  const body=suffix=>({required:true,...json(ref(model+suffix))});
  paths["/api/"+path]={
    get:{summary:"Список "+path,parameters:[
      {name:"page",in:"query",schema:{type:"integer",minimum:1}},
      {name:"size",in:"query",schema:{type:"integer",minimum:1,maximum:100}}],
      responses:{200:list}},
    post:{summary:"Создать "+path,requestBody:body("Input"),responses:{201:ok,400:error}},
    delete:{summary:"Удалить все "+path,parameters:[
      {name:"confirm",in:"query",required:true,schema:{type:"string",enum:["delete-all"]}}],
      responses:{200:{description:"Количество удалённых записей"},400:error}}
  };
  paths["/api/"+path+"/{id}"]={
    get:{summary:"Получить "+path,parameters:[id],responses:{200:ok,404:missing}},
    put:{summary:"Изменить "+path,parameters:[id],requestBody:body("Update"),responses:{200:ok,400:error,404:missing}},
    delete:{summary:"Удалить "+path,parameters:[id],responses:{204:{description:"Удалено"},404:missing}}
  };
}
for(const name of ["groupname","group","destination","country","prices","bookings"])
  paths["/api/tours/{id}/"+name]={get:{summary:"Запрос тура: "+name,parameters:[id],
    responses:{200:{description:"Результат SQL-запроса",...json({type:"array",items:{type:"object"}})},400:error}}};
module.exports=require("swagger-jsdoc")({definition:{openapi:"3.0.3",
  info:{title:"Турагентство",version:"1.0.0"},components:{schemas},paths},apis:[]});
