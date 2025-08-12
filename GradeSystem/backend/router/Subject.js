const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');

router.get('/', async (req, res) => {
    let subjectList=await db('subject').select().where({}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    var now_subjectList=[];

    for(var i=0;i<subjectList.length;i++){
        if(i>0){
            var now_user=await db('user').select().where({"uid":subjectList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
            if(now_user.length>0){
                now_subjectList.push({...subjectList[i],"user":now_user[0]});
            }else{
                now_subjectList.push({...subjectList[i],"user":{}}); 
            }
        }
    }
    subjectList=now_subjectList;
    return  res.status(200).json({"code":200,"subjectList":subjectList});
});

router.post('/', async (req, res) => {
    let {name} =req.body;
    let {uid} = req.body;

    await db('subject').insert({"name":name,"uid":uid}).then(async result=>{
        return res.status(200).json({"code":200,"message": "Successful addition of subject!"});
    })
    .catch(error=>{
        return res.status(400).json({"code":400,"message":"New subject process error! Contact the administrator for maintenance."});
    });;
});

router.put('/', async (req, res) => {
    let {sid} =req.body;
    let {name} =req.body;

    await db('subject').select().where({"sid":sid}).then(async result=>{
        if(result.length>0){
            await db('subject').where({"sid":sid}).update({"name":name});
            return res.status(200).json({"code":200,"message": "Edit subject success."});
        }else{
            return res.status(400).json({"code":400,"message": "This subject cannot be found."})
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});

router.delete('/', async (req, res) => {
    let {sid} = req.body;
    await db('subject_user').where({"sid":sid}).update({"sid":1});
    await db('subject').where({"sid":sid}).del();
    return res.status(200).json({"code":200,"message": "Delete subject success."});
});

module.exports = router