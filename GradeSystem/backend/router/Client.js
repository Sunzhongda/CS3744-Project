const express = require('express')
const router = express.Router()
const db = require('../db/index')
const request=require('request');
const uuid=require('node-uuid');

router.get('/', async (req, res) => {
    let userList=await db('user').select().where({"role":"student"}).catch(error=>{ return res.status(400).json({"code":400,"message":"System error!"});});
    return  res.status(200).json({"code":200,"userList":userList});
});

router.post('/login', async (req, res) => {
    let {username} =req.body;
    let {password} =req.body;
    if(password && username){
        await db('user').select().where({"username":username,"password":password}).then(result=>{
            if(result.length>0){
                return res.status(200).json({"code":200,"message": "Login successful!","user":result[0]})
            }else{
                return res.status(400).json({"code":400,"message": "The username or password is incorrect"})
            }
        }).catch(error=>{
            return res.status(400).json({"code":400,"message":"Login error!"});
        });       
    }else{
        return res.status(400).json({"code":400,"message": "The username and password cannot be empty!"});
    }
});


router.post('/register', async (req, res) => {
    let {username} = req.body;
    let {name} = req.body;
    let {password} = req.body;
    let {role} = req.body;
    await db('user').select().where({"username":username}).then(async result=>{
        if(result.length>0){
            return res.status(400).json({"code":400,"message": "Username has been registered! Please select a different user name to register."})
        }else{
            await db('user').insert({"username":username,"name":name,"password":password,"role":role});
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

    await db('user').select().where({"username":username}).then(async result=>{
        if(result.length>0){
            if(result[0].uid==uid){
                await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
                return res.status(200).json({"code":200,"message": "Edit User success."});
            }else{
                return res.status(400).json({"code":400,"message": "This user name has already been registered!"})
            }
        }else{
            await db('user').where({"uid":uid}).update({"username":username,"name":name,"password":password});
            return res.status(200).json({"code":200,"message": "Edit User success."});
        }
    }).catch(error=>{
        return res.status(400).json({"code":400,"message":"An error occurred in the editing process! Contact the administrator for maintenance."});
    });
});
router.delete('/', async (req, res) => {
    let {uid} = req.body;
    await db('grades').where({"uid":uid}).del();
    await db('user').where({"uid":uid}).del();
    return res.status(200).json({"code":200,"message": "Delete User success."});
});




module.exports = router