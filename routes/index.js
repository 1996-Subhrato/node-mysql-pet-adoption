var express = require('express');
var router = express.Router();
router.use(express.json());
//post method wala object get krne ke liye
router.use(express.urlencoded({extended: true}));


var indexcontroller = require('../controllers/indexController');


router.get('/',indexcontroller.RenderIndexPage);
//adopt Page
router.get('/adopt',indexcontroller.RenderAdoptPage);
//fetch all pets
router.get('/fetchall',indexcontroller.fetchAll);
router.get('/viewcategory',indexcontroller.viewCategory);
//fetchpets by category id
router.get('/fetchpetswithCategoryId/:categoryId',indexcontroller.fetchpets);

//single-adopt page
router.get('/single_adopt/:id',indexcontroller.renderSingleAdopt);
router.get('/fetchsinglepet/:id',indexcontroller.fetchSinglePetData);

//render about page
router.get('/about',indexcontroller.RenderAboutPage);
router.get('/contact',indexcontroller.RenderContactPage);
module.exports = router;