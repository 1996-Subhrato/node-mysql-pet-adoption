var indexController = {};
var db = require("../db.config");
const jwt = require("jsonwebtoken");

var nodemailer = require('nodemailer');
var petModel = db.pet;
var categoryModel = db.category;
indexController.RenderIndexPage = (req, res) => {
    res.render('index');
}
indexController.RenderAdoptPage = (req, res) => {
    res.render('adoption');
}
indexController.fetchAll = async (req, res) => {
    try {
        var records = await petModel.findAll({ where: { is_available: 'Available' } });
        res.json({ error: false, records: records });
    }
    catch (e) {
        res.json({ error: true, records: [] });
    }
}
indexController.viewCategory = async (req, res) => {
    try {
        var records = await categoryModel.findAll();
        //console.log(records);
        res.json({ error: false, records: records });
    }
    catch (e) {
        res.json({ error: true, records: [] });
    }
}
indexController.fetchpets = async (req, res) => {
    try {
        var { categoryId } = req.params;
        var records = await petModel.findAll({ where: { categoryId: categoryId, is_available: 'Available' } });
        res.json({ error: false, records: records });
    }
    catch (e) {
        res.json({ error: true, records: [] });
    }
}
indexController.renderSingleAdopt = (req, res) => {
    res.render('single_adoption', { id: req.params.id });
}
indexController.fetchSinglePetData = async (req, res) => {
    try {
        var { id } = req.params;
        var records = await petModel.findAll({ where: { id: id } });
        res.json({ error: false, records: records });
    }
    catch (e) {
        res.json({ error: true, records: [] });
    }
}

//render about page
indexController.RenderAboutPage = (req, res) => {
    res.render('about');
}
indexController.RenderContactPage = (req, res) => {
    res.render('contact');
}
module.exports = indexController;