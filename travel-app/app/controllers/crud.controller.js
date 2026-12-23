module.exports = Model => {
  const allowed = Object.keys(Model.rawAttributes).filter(k=>!["id","createdAt","updatedAt"].includes(k));
  const fields = body => Object.fromEntries(allowed.filter(k=>Object.hasOwn(body||{},k)).map(k=>[k,body[k]]));
  const fail = (res,e) => res.status(e.name?.includes("Validation") || e.name?.includes("Constraint") ? 400 : 500).json({error:e.message});
  const id = req => Number(req.params.id);
  return {
    async create(req,res) { try {res.status(201).json(await Model.create(fields(req.body)));} catch(e){fail(res,e);} },
    async findAll(req,res) { try {
      const size=Math.max(1,Math.min(100,Number(req.query.size)||20));
      const page=Math.max(1,Number(req.query.page)||1);
      res.json(await Model.findAndCountAll({limit:size,offset:(page-1)*size,order:[["id","ASC"]]}));
    } catch(e){fail(res,e);} },
    async findOne(req,res) { try { const row=await Model.findByPk(id(req)); row ? res.json(row) : res.sendStatus(404); } catch(e){fail(res,e);} },
    async update(req,res) { try { const row=await Model.findByPk(id(req)); if(!row)return res.sendStatus(404); res.json(await row.update(fields(req.body))); } catch(e){fail(res,e);} },
    async delete(req,res) { try { const n=await Model.destroy({where:{id:id(req)}}); n ? res.sendStatus(204) : res.sendStatus(404); } catch(e){fail(res,e);} },
    async deleteAll(req,res) { try { if(req.query.confirm!=="delete-all") return res.status(400).json({error:"Укажите confirm=delete-all"}); res.json({deleted:await Model.destroy({where:{}})}); } catch(e){fail(res,e);} }
  };
};
