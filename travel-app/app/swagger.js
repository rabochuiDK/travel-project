const {resources}=require("./routes");
const paths={};
const id={name:"id",in:"path",required:true,schema:{type:"integer"}};
const response={200:{description:"Успешный ответ"},400:{description:"Ошибка данных"},404:{description:"Запись не найдена"}};
const body={required:true,content:{"application/json":{schema:{type:"object",additionalProperties:true}}}};
for(const path of Object.keys(resources)) {
  paths["/api/"+path]={
    get:{summary:"Список "+path,parameters:[{name:"page",in:"query",schema:{type:"integer"}},{name:"size",in:"query",schema:{type:"integer"}}],responses:response},
    post:{summary:"Создать "+path,requestBody:body,responses:{201:{description:"Создано"},400:response[400]}},
    delete:{summary:"Удалить все "+path,parameters:[{name:"confirm",in:"query",required:true,schema:{type:"string",enum:["delete-all"]}}],responses:response}
  };
  paths["/api/"+path+"/{id}"]={
    get:{summary:"Получить "+path,parameters:[id],responses:response},
    put:{summary:"Изменить "+path,parameters:[id],requestBody:body,responses:response},
    delete:{summary:"Удалить "+path,parameters:[id],responses:{204:{description:"Удалено"},404:response[404]}}
  };
}
for(const name of ["groupname","group","destination","country","prices","bookings"])
  paths["/api/tours/{id}/"+name]={get:{summary:"Запрос тура: "+name,parameters:[id],responses:response}};
module.exports=require("swagger-jsdoc")({definition:{openapi:"3.0.3",info:{title:"Турагентство",version:"1.0.0"},paths},apis:[]});
