var connection=require("../connection");
//getting the model for inserting the data
var db=require("../db.config");
const e = require("express");

var adminController={};
//to use in operator
var {Op}=require("sequelize");
var jwt=require('jsonwebtoken');
//for email sending
var nodemailer = require('nodemailer');

var secret_key='abcd#$%@12345678';
//making function to call in admin.js route directly
//adding data too the table
var AdminModel=db.admin;
var categoryModel=db.category;
var subCategoryModel=db.sub_category;
var petModel=db.pet;
var AdoptionModel=db.adoption_form;

adminController.loginPage=(req,res)=>
{
    res.render('admin/login');
}
adminController.loginAdmin=async (req,res)=>
{
    try
    {
        var {email, password} = req.body;
        var result=await AdminModel.findAll({
            where:
                {
                    email:email,
                    password:password
                }
        });
        //console.log(result.length);
        if(result.length>0)
        {
            var payload={
                id:result[0].id,
                email:result[0].email,
                name:result[0].name
            }
            var token=jwt.sign(payload,secret_key,{expiresIn:'1D'});
            res.cookie('AdminToken',token);
            res.json({error:false,message:"Login Successful"});
        }
        else
        {
            res.json({error: true, message: "Wrong Email or Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderManageCategory=(req,res)=>
{
    res.render('admin/manage_category');
}
adminController.addCategory=async (req,res)=>
{
    var {name} = req.body;
    var result = await categoryModel.findAll({where: {name: name}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/categoryPic/${photo.name}`;
        var db_path = `/categoryPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            }
            else {
                try {
                    req.body.photo = db_path;
                    await categoryModel.create(req.body);
                    res.json({error: false, message: "Category Created Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "Category Already Exists"});
    }
}
adminController.viewCategory=async (req,res)=>
{
    try
    {
        var records = await categoryModel.findAll();
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteCategory=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await categoryModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderSubManageCategory=(req,res)=>
{
    res.render('admin/manage_subcategory');
}
//add sub category
adminController.addSubCategory=async (req,res)=>
{
    try
    {
        var {name,categoryId}=req.body;
        var record=await subCategoryModel.findAll({where :{name:name ,categoryId:categoryId}});

        if(record.length>0)
        {
            res.json({error:true,message:"Sub-Category Already Exists"});
        }
        else {
            await subCategoryModel.create(req.body);
            res.json({error: false, message: "New Sub-Category Added"});
        }
    }
    catch(e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.viewSubCategory=async (req,res)=>
{
    try
    {
        var records = await subCategoryModel.findAll({
            include: [
                {
                    model: categoryModel,
                    attributes: ['name'] //konse course ke column chahiye
                }
            ]
        });
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deleteSubCategory=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await subCategoryModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.renderpet=(req,res)=>
{
    res.render('admin/manage_pet');
}
adminController.SubCategorywithId=async (req,res)=>
{
    try
    {
        var {categoryId}=req.params;
        var records = await subCategoryModel.findAll({
            where:{categoryId:categoryId},
            include: [
                {
                    model: categoryModel,
                    attributes: ['name'] //konse course ke column chahiye
                }
            ]
        });
        //console.log(records);
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.addPet=async (req,res)=>
{
    var {name} = req.body;
    var result = await petModel.findAll({where: {name: name}});
    if (result.length == 0) {
        var {photo} = req.files;
        var server_path = `public/petPic/${photo.name}`;
        var db_path = `/petPic/${photo.name}`;
        photo.mv(server_path, async (error) => {
            if (error) {
                res.json({error: true, message: error.message});
            } else {
                try {
                    req.body.photo = db_path;
                    await petModel.create(req.body);
                    res.json({error: false, message: "Pet Added Successfully"});
                } catch (e) {
                    res.json({error: true, message: e.message});
                }
            }
        });
    } else {
        res.json({error: true, message: "Pet Already Added"});
    }
}

adminController.viewPet=async (req,res)=>
{
    try
    {
        var records = await petModel.findAll({});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,records:[]});
    }
}
adminController.deletepet=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        var record=await petModel.destroy({where:{id:id}});
        res.json({error:false,message:"Data Deleted SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.changePassword=async (req,res)=>
{
    res.render('admin/changePassword');
}
adminController.updatePassword=async (req,res)=>
{
    try
    {
        var {id}=req.admin;
        var {password,new_password}=req.body;
        var records=await AdminModel.findAll({where:{id:id,password:password}});
        if(records.length>0)
        {
            await AdminModel.update({password:new_password}, {where: {id: id}});
            //console.log(records);
            res.json({error: false, message: "Password Updated SuccessFully"});
        }
        else
        {
            res.json({error:true,message:"Invalid Password"});
        }
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.logout=(req,res)=>
{
    res.clearCookie('AdminToken');
    res.redirect('/admin/login');
}
adminController.renderDashboard=(req,res)=>
{
    res.render('admin/dashboard');
}
adminController.renderAdoptionReq=(req,res)=>
{
    res.render('admin/manage_adoption_req');
}
adminController.fetchAdoptionReq=async (req,res)=>
{
    try
    {
        var records=await AdoptionModel.findAll({where:{adoption_status:'pending'}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.updateRequest=async (req,res)=>
{
    try
    {
        var {id}=req.params;
        await AdoptionModel.update(req.body,{where:{id:id}});
        res.json({error:false,message:"Data Updated SuccessFully"});
    }
    catch (e)
    {
        res.json({error:true,message:e.message});
    }
}
adminController.updatePet=async (req,res)=>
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
adminController.renderApprovedReq=(req,res)=>
{
    res.render('admin/view_approved_req');
}
adminController.fetchApprovedReq=async (req,res)=>
{
    try
    {
        var records=await AdoptionModel.findAll({where:{adoption_status:'Approved'}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}
adminController.renderCanceledReq=(req,res)=>
{
    res.render('admin/view_canceled_req');
}
adminController.fetchCanceledReq=async (req,res)=>
{
    try
    {
        var records=await AdoptionModel.findAll({where:{adoption_status:'Rejected'}});
        res.json({error:false,records:records});
    }
    catch (e)
    {
        res.json({error:true,message:e.message,records:[]});
    }
}

adminController.sendEmail = async (req, res) => {
    try {
        var {email,status,name} = req.body;
        var transporter = nodemailer.createTransport({
            service: 'gmail', // You can use other services like Outlook, Yahoo, etc.
            auth: {
                user: 'dummymail2003s@gmail.com', // Your email address
                pass: 'uevludqlpergxtje', // uevludqlpergxtje
            },
        });
        // Email options
        const mailOptions = {
            from: 'dummymail2003s@gmail.com', // Sender's email
            to: email, // Receiver's email
            subject: 'Subject: Your Pet Adoption Request Has Been '+status,
            // text: 'This is a test email sent using Nodemailer.',
            html: `<h1>Dear ${name}</h1>
This is to inform you that your Pet Adoption Request has been ${status} If you have any questions or need further assistance, feel free to contact our support team. Thank you for shopping with us—we appreciate your trust and look forward to serving you again!
<h4>
Best regards,</h4>
<h4>
Petz
</h4>`, // HTML body

        };

        // Send the email
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                //console.log('Error occurred:', error);
                res.json({error: true, message: error.message});
            } else {
                //console.log('Email sent:', info.response);
                res.json({error:false, message: "E-Mail Sent Successfully"});
            }
        });
    } catch (e) {
        res.json({error: true, message: e.message});
    }
}
module.exports = adminController;
