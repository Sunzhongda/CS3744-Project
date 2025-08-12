const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');

router.get('/', async (req, res) => {
    let gradesList=await db('grades').select().where({}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    var now_gradesList=[];

    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});

router.post('/teacher', async (req, res) => {
    let {uid} =req.body;
    let examList=await db('exam').select('*').where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    let gradesList=[];
    for(var j=0;j<examList.length;j++){
        var now=await db('grades').select().where({"examNumber":examList[j].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
        now.forEach(element => {
            gradesList.push(element);
        });
    }
    
    var now_gradesList=[];
    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});



router.post('/teacherFind', async (req, res) => {
    let {examName} =req.body;
    let {uid} =req.body;
    let examList=await db('exam').select('*').where('name', 'like', `%${examName}%`).where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    let gradesList=[];
    for(var j=0;j<examList.length;j++){
        var now=await db('grades').select().where({"examNumber":examList[j].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
        now.forEach(element => {
            gradesList.push(element);
        });
    }
    
    var now_gradesList=[];
    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});

router.post('/student', async (req, res) => {
    let {uid} =req.body;
    let gradesList=await db('grades').select().where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});;
   
    var now_gradesList=[];
    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});

router.post('/studentFind', async (req, res) => {
    let {examName} =req.body;
    let {uid} =req.body;
    let examList=await db('exam').select('*').where('name', 'like', `%${examName}%`).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    let gradesList=[];
    for(var j=0;j<examList.length;j++){
        var now=await db('grades').select().where({"examNumber":examList[j].examNumber}).where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
        now.forEach(element => {
            gradesList.push(element);
        });
    }
    
    var now_gradesList=[];
    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});

router.post('/adminFind', async (req, res) => {
    let {examName} =req.body;
    let examList=await db('exam').select('*').where('name', 'like', `%${examName}%`).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    let gradesList=[];
    for(var j=0;j<examList.length;j++){
        var now=await db('grades').select().where({"examNumber":examList[j].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"})});
        now.forEach(element => {
            gradesList.push(element);
        });
    }
    
    var now_gradesList=[];
    for(var i=0;i<gradesList.length;i++){
        var now_user=await db('user').select().where({"uid":gradesList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        var now_exam=await db('exam').select().where({"examNumber":gradesList[i].examNumber}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error! Contact the administrator for maintenance."});});
        if(now_user.length>0){
            now_gradesList.push({...gradesList[i],"user":now_user[0],"exam":now_exam[0]});
        }else{
            now_gradesList.push({...gradesList[i],"user":{}}); 
        }
    }
    gradesList=now_gradesList;
    return  res.status(200).json({"code":200,"gradesList":gradesList});
});

router.post('/', async (req, res) => {
    let {examNumber} =req.body;
    let {uid} = req.body;
    await db('grades').insert({"uid":uid,"examNumber":examNumber}).then(async result=>{
        return res.status(200).json({"code":200,"message": "Successful addition of gradess!"});
    })
    .catch(error=>{
        return res.status(400).json({"code":400,"message":"New grades process error! Contact the administrator for maintenance."});
    });
});


router.delete('/', async (req, res) => {
    let {gradesNumber} = req.body; 
    await db('grades').where({"gradesNumber":gradesNumber}).del();
    return res.status(200).json({"code":200,"message": "Delete grades success."});
});

router.put('/', async (req, res) => {
    let {gradesNumber} =req.body;
    let {score} =req.body;

    await db('grades').select().where({"gradesNumber":gradesNumber}).then(async result=>{
        if(result.length>0){
            await db('grades').where({"gradesNumber":gradesNumber}).update({"score":score});
            return res.status(200).json({"code":200,"message": "Edit grades success."});
        }else{
            return res.status(400).json({"code":400,"message": "This grades cannot be found."})
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});

module.exports = router