const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');

router.get('/', async (req, res) => {
    let examList=await db('exam').select().where({}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    var now_examList=[];

    for(var i=0;i<examList.length;i++){
        var now_user=await db('user').select().where({"uid":examList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_classroom=await db('classroom').select().where({"cid":examList[i].cid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});

        if(now_user.length>0){
            now_examList.push({...examList[i],"user":now_user[0],"classroom":now_classroom[0]});
        }else{
            now_examList.push({...examList[i],"user":{}}); 
        }
    }
    examList=now_examList;
    return  res.status(200).json({"code":200,"examList":examList});
});

router.post('/findUid', async (req, res) => {
   
    let {uid} = req.body;
   
    let examList=await db('exam').select().where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    var now_examList=[];

    for(var i=0;i<examList.length;i++){
        var now_user=await db('user').select().where({"uid":examList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_classroom=await db('classroom').select().where({"cid":examList[i].cid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});

        if(now_user.length>0){
            now_examList.push({...examList[i],"user":now_user[0],"classroom":now_classroom[0]});
        }else{
            now_examList.push({...examList[i],"user":{}}); 
        }
    }
    examList=now_examList;
    return  res.status(200).json({"code":200,"examList":examList});
});

router.post('/', async (req, res) => {
    let {name} =req.body;
    let {uid} = req.body;
    let {cid} = req.body;
    let {startTime} = req.body;
    let {endTime} = req.body;

    await db('exam').insert({"cid":cid,"name":name,"uid":uid,"startTime":startTime,"endTime":endTime}).then(async result=>{
        return res.status(200).json({"code":200,"message": "Successful addition of exams!"});
    })
    .catch(error=>{
        return res.status(400).json({"code":400,"message":"New exam process error! Contact the administrator for maintenance."});
    });;
});

router.put('/', async (req, res) => {
    let {examNumber} =req.body;
    let {cid} = req.body;
    let {uid} = req.body;
    let {startTime} = req.body;
    let {endTime} = req.body;
    let {name} =req.body;

    await db('exam').select().where({"examNumber":examNumber}).then(async result=>{
        if(result.length>0){
            await db('exam').where({"examNumber":examNumber}).update({"startTime":startTime,"endTime":endTime,"name":name,"cid":cid,"uid":uid});
            return res.status(200).json({"code":200,"message": "Edit exam success."});
        }else{
            return res.status(400).json({"code":400,"message": "This exam cannot be found."})
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});

router.delete('/', async (req, res) => {
    let {examNumber} = req.body;
    await db('grades').where({"examNumber":examNumber}).del();
    await db('exam').where({"examNumber":examNumber}).del();
    return res.status(200).json({"code":200,"message": "Delete exam success."});
});

module.exports = router