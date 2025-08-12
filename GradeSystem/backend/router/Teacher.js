const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');

router.get('/', async (req, res) => {
    let userList=await db('user').select().where({"role":"teacher"}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    let nowUserList=[];
    for(var i=0;i<userList.length;i++){
       var subject_user=await db('subject_user').select().where({"uid":userList[i].uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
       var subject=await db('subject').select().where({"sid":subject_user[0].sid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
       nowUserList.push({...userList[i],"subject":subject[0]});
    }
    return  res.status(200).json({"code":200,"teacherList":nowUserList});
});

router.post('/', async (req, res) => {
    let {username} = req.body;
    let {name} = req.body;
    let {password} = req.body;
    let role = "teacher";
    let {sid} = req.body;
    await db('user').select().where({"username":username}).then(async result=>{
        if(result.length>0){
            return res.status(400).json({"code":400,"message": "Username has been registered! Please select a different user name to register."}) 
        }else{
            await db('user').insert({"username":username,"name":name,"password":password,"role":role});
            var user=await db('user').select().where({"username":username});
            await db('subject_user').insert({"uid":user[0].uid,"sid":sid});
            return res.status(200).json({"code":200,"message": "Registered successfully!"});
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the registration process! Contact the administrator for maintenance."});
    });
});


router.put('/', async (req, res) => {
    let {uid} = req.body;
    let {username} = req.body;
    let {name} = req.body;
    let {password} = req.body;
    let {sid} = req.body;

    await db('user').select().where({"username":username}).then(async result=>{
        if(result.length>0){
            if(result[0].uid==uid){
                await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
                await db('subject_user').where({"uid":uid}).del();
                await db('subject_user').insert({"uid":uid,"sid":sid});
                return res.status(200).json({"code":200,"message": "Edit Teacher success."});
            }else{
                return res.status(400).json({"code":400,"message": "This user name has already been registered!"})
            }
        }else{
            await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
            await db('subject_user').where({"uid":uid}).del();
            await db('subject_user').insert({"uid":uid,"sid":sid});
            return res.status(200).json({"code":200,"message": "Edit Teacher success."});
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});


router.put('/me', async (req, res) => {
    let {uid} = req.body;
    let {username} = req.body;
    let {name} = req.body;
    let {password} = req.body;

    await db('user').select().where({"username":username}).then(async result=>{
        if(result.length>0){
            if(result[0].uid==uid){
                await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
                return res.status(200).json({"code":200,"message": "Edit Teacher success."});
            }else{
                return res.status(400).json({"code":400,"message": "This user name has already been registered!"})
            }
        }else{
            await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
            return res.status(200).json({"code":200,"message": "Edit Teacher success."});
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});

router.delete('/', async (req, res) => {
    let {uid} = req.body;
    let examList=await db('exam').select().where({"uid":uid}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    for(var i=0;i<examList.length;i++){
        await db('grades').where({"examNumber":examList[i].examNumber}).del();
    }
    await db('subject_user').where({"uid":uid}).del();
    await db('exam').where({"uid":uid}).del();
    await db('user').where({"uid":uid}).del();
    return res.status(200).json({"code":200,"message": "Delete Teacher success."});
});

module.exports = router