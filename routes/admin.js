var express = require('express');
var adminRouter = express.Router();

var jwt = require('jsonwebtoken');
var secret_key = 'abcd#$%@12345678';

//json get krne ke liye
adminRouter.use(express.urlencoded({ extended: true }));
adminRouter.use(express.json());

var cookieParser = require('cookie-parser');
adminRouter.use(cookieParser());

var connection = require("../connection");
var adminController = require("../controllers/adminController");
const indexcontroller = require("../controllers/indexController");

function AuthorizeAdmin(req, res, next) {

    //console.log(req.cookies);
    var token = req.cookies.AdminToken;
    if (!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.redirect('/admin/login');
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin = jwt.verify(token, secret_key); //data nikalo payload wala
            next();
        }
        catch (e) {
            res.redirect('/admin/login');
        }
    }
}
//json value k liye middleware
function AuthorizeAdmin_HTTP(req, res, next) {
    //console.log(req.cookies);
    var token = req.cookies.AdminToken;
    if (!token) //agar token nahi hai toh seedha login page pe lae jao
    {
        res.json({ error: true, message: 'Unautherized Access' });
    }
    else {
        try //token manually change hua hai yaa nahi verify krna hai
        {
            req.admin = jwt.verify(token, secret_key); //data nikalo payload wala
            next();
        }
        catch (e) {
            res.json({ error: true, message: 'Unautherized Access' });
        }
    }
}
//login admin
adminRouter.get('/login', adminController.loginPage);
adminRouter.post('/login', adminController.loginAdmin);

//manage category
adminRouter.get('/manageCategory', AuthorizeAdmin_HTTP, adminController.renderManageCategory);
adminRouter.post('/add_category', AuthorizeAdmin_HTTP, adminController.addCategory);
adminRouter.get('/viewcategory', AuthorizeAdmin_HTTP, adminController.viewCategory);
adminRouter.delete('/delete_category/:id', AuthorizeAdmin_HTTP, adminController.deleteCategory);

//manage sub category
adminRouter.get('/manageSubCategory', AuthorizeAdmin_HTTP, adminController.renderSubManageCategory);
adminRouter.post('/add_sub_category', AuthorizeAdmin_HTTP, adminController.addSubCategory);
adminRouter.get('/view_sub_category', AuthorizeAdmin_HTTP, adminController.viewSubCategory);
adminRouter.delete('/delete_sub_category/:id', AuthorizeAdmin_HTTP, adminController.deleteSubCategory);
//manage pets
adminRouter.get('/pet', AuthorizeAdmin_HTTP, adminController.renderpet)
//sub category with id
adminRouter.get('/fetchSubcategories/:categoryId', AuthorizeAdmin_HTTP, adminController.SubCategorywithId);
//pet
adminRouter.post('/addpet', AuthorizeAdmin_HTTP, adminController.addPet);
adminRouter.get('/viewpet', AuthorizeAdmin_HTTP, adminController.viewPet);
adminRouter.delete('/delete_pet/:id', AuthorizeAdmin_HTTP, adminController.deletepet);

//change password
adminRouter.get('/changePassword', AuthorizeAdmin_HTTP, adminController.changePassword);
adminRouter.put('/changePassword', AuthorizeAdmin_HTTP, adminController.updatePassword);
adminRouter.get('/logout', AuthorizeAdmin_HTTP, adminController.logout);

//render dashboard
adminRouter.get('/dashboard', AuthorizeAdmin, adminController.renderDashboard);

//adoption req
adminRouter.get('/adoption_req', AuthorizeAdmin, adminController.renderAdoptionReq);
adminRouter.get('/fetchAdoptionReq', AuthorizeAdmin_HTTP, adminController.fetchAdoptionReq);
adminRouter.put('/update_status/:id', AuthorizeAdmin_HTTP, adminController.updateRequest);
adminRouter.put('/update_pet/:id', AuthorizeAdmin_HTTP, adminController.updatePet);

//approved req
adminRouter.get('/approved_req', AuthorizeAdmin, adminController.renderApprovedReq);
adminRouter.get('/fetchApprovedReq', AuthorizeAdmin_HTTP, adminController.fetchApprovedReq);

//canceled
adminRouter.get('/canceled_req', AuthorizeAdmin, adminController.renderCanceledReq);
adminRouter.get('/fetchCanceledReq', AuthorizeAdmin_HTTP, adminController.fetchCanceledReq);

//send email
adminRouter.post('/send-email', AuthorizeAdmin_HTTP, adminController.sendEmail);

module.exports = adminRouter;