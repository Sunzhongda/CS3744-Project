const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');

router.get('/', async (req, res) => {
    let classroomList=await db('classroom').select().where({}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    var now_classroomList=[];

    for(var i=0;i<classroomList.length;i++){
        var now_user=await db('user').select().where({"uid":classroomList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_classroomList.push({...classroomList[i],"user":now_user[0]});
        }else{
            now_classroomList.push({...classroomList[i],"user":{}}); 
        }
    }
    classroomList=now_classroomList;
    return  res.status(200).json({"code":200,"classroomList":classroomList});
});

router.post('/', async (req, res) => {
    let {buildingName} =req.body;
    let {name} =req.body;
    let {uid} = req.body;
    await db('classroom').insert({"buildingName":buildingName,"name":name,"uid":uid}).then(async result=>{
        return res.status(200).json({"code":200,"message": "Successful addition of classrooms!"});
    })
    .catch(error=>{
        return res.status(400).json({"code":400,"message":"New classroom process error! Contact the administrator for maintenance."});
    });;
});

router.put('/', async (req, res) => {
    let {buildingName} =req.body;
    let {name} =req.body;
    let {cid} = req.body;
    await db('classroom').select().where({"cid":cid}).then(async result=>{
        if(result.length>0){
            await db('classroom').where({"cid":cid}).update({"name":name,"buildingName":buildingName});
            return res.status(200).json({"code":200,"message": "Edit classroom success."});
        }else{
            return res.status(400).json({"code":400,"message": "This classroom cannot be found."})
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});

router.delete('/', async (req, res) => {
    let {cid} = req.body;
    let examList=await db('exam').select().where({"cid":cid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
    for(var i=0;i<examList.length;i++){
       var nowGradesList=await db('grades').select({"examNumber":examList[i].examNumber}).where({"cid":cid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
       for(var j=0;j<nowGradesList.length;j++){
        await db('grades').where({"gradesNumber":nowGradesList[j].gradesNumber}).del();
       }
       await db('exam').where({"examNumber":examList[i].examNumber}).del();
    }
    await db('classroom').where({"cid":cid}).del();
    return res.status(200).json({"code":200,"message": "Delete classroom success."});
});

module.exports = router