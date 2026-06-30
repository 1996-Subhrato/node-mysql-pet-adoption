var jwt = require('jsonwebtoken');
var secret_key = 'abcd#$%@12345678';
var db = require('../db.config');

var {Op}=require("sequelize");


var userController = {};

var usermodel=db.user;
var petAdoptionModel=db.adoption_form;
var petModel=db.pet;

userController.renderSignUpPage=(req,res)=>
{
    res.render('user/signup');
}
userController.renderLoginPage=(req,res)=>
{
    res.render('user/login');
}
//register usersPic and login usersPic
userController.registerUser = async (req, res) => {
    var {email} = req.body;
    var result = await usermodel.findAll({where: {email: email}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/usersPic/${photo.name}`;
        var db_path = `/usersPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.create(req.body);
                    res.json({error: false, message: "User added Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "User Already Exists"});
    }
}
userController.loginUser = async (req, res) => {
    try {
        var {email, password} = req.body;
        var result = await usermodel.findAll({
            where:
                {
                    email: email,
                    password: password
                }
        });
        //console.log(result.length);
        if (result.length == 1) {
            //agar status active hai toh hi usersPic login  kr skta hai
            var result2 = await usermodel.findAll({where: {email: email, status: 'Active'}});
            //seedha result se status bhi nikal skte hai result[0].status krke
            if (result2.length > 0) {
                //console.log(result[0].email);
                var payload = {
                    id: result[0].id,
                    email: result[0].email,
                    name: result[0].first_name
                }
                var token = jwt.sign(payload, secret_key, {expiresIn: '1D'});
                res.cookie('UserToken', token);
                res.json({error: false, message: "Login Successfull"});
            } else {
                res.json({error: true, message: "User Blocked By Admin , Please Contact Admin To Unblock"});
            }
        } else {
            res.json({error: true, message: "Invalid Cridentails"});
        }
        // res.json({error:true,message:""});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.checkToken= (req,res)=>
{
    if(req.cookies.UserToken)
    {
        res.json({error:false});
    }
    else
    {
        res.json({error:true});
    }
}
userController.renderPetAdoptionPage=(req,res)=>
{
    res.render('user/adoption_form',{petId:req.params.petId});
}
userController.adoptPet=async (req,res)=>
{
    try
    {
        req.body.userId=req.user.id;
        var records=await petAdoptionModel.create(req.body);
        res.json({error:false,message:"Pet Adopted Successfully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.updatePet2=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await petModel.update(req.body,{where:{id:id}});
        res.json({error:false,message:"Data Updated SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
userController.logoutUser = (req, res) => {
    res.clearCookie('UserToken');
    res.redirect('/user/login');
}
userController.renderProfile = (req, res) => {
    res.render('user/profile');
}
userController.showProfile = async (req, res) => {
    var {id} = req.user;
    var records = await usermodel.findAll({where: {id: id}});
    if (records.length > 0) {
        res.json({error: false, records: records});
    } else {
        res.json({error: true, records: []});
    }
}
userController.updateProfile = async (req, res) => {
    try {
        var {id} = req.params;

        var {photo} = req.files;
        var server_path = `public/usersPic/${photo.name}`;
        var db_path = `/usersPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await usermodel.update(req.body, {where: {id: id}});
                    res.json({error: false, message: "Details Updated Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.updateProfile2 = async (req, res) => {
    try {
        var {id} = req.params;
        await usermodel.update(req.body, {where: {id: id}});
        res.json({error: false, message: "Details Updated SuccessFully"});
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.changePassword = async (req, res) => {
    res.render('user/changePassword');
}

userController.updatePassword = async (req, res) => {
    try {
        var {id} = req.user;
        var {password, new_password} = req.body;
        var records = await usermodel.findAll({where: {id: id, password: password}});
        if (records.length > 0) {
            await usermodel.update({password: new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        } else {
            res.json({error: true, message: "Invalid Password"});
        }
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
userController.renderDashBoard = (req, res) => {
    res.render('user/dashboard',{name:req.user.name});
}
userController.thankyou= (req,res)=>
{
    res.render('user/thankyou');
}
userController.RenderMyAdoption= (req,res)=>
{
    res.render('user/my_adoption');
}
userController.fetchMyAdoption = async (req, res) => {
    try
    {
        var {id}=req.user;
        var records=await petAdoptionModel.findAll({
            where:{userId:id},
            include:[{
                model:petModel,
                attributes:['photo','name','age','weight','color','gender','vaccinated','friendly_to_other_pets','children_friendly','about','is_available']
            }]
        });
        res.json({error: false,records:records});
    }
    catch (e)
    {
        res.json({error: true, records:[]});
    }
}
module.exports = userController;