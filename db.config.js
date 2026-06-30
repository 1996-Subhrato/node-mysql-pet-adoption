var Sequelize = require("sequelize");
var dbName = 'node_pet_adoption'; //database name
var dbUser = 'root';
var dbPassword = 'system';

var sequelize = new Sequelize(dbName, dbUser, dbPassword, {
    host: 'localhost',
    port: 3306,
    dialect: 'mysql',
});

var db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

/* MODELS */
db.admin = require('./models/admin')(sequelize, Sequelize);
db.category = require('./models/category')(sequelize, Sequelize);
//sub categories
db.sub_category = require('./models/subcategory')(sequelize, Sequelize);
db.category.hasMany(db.sub_category, { foreignKey: 'categoryId' });
db.sub_category.belongsTo(db.category);
//pets
db.pet = require('./models/pet')(sequelize, Sequelize);
db.sub_category.hasMany(db.pet, { foreignKey: 'subcategoryId' });
db.pet.belongsTo(db.sub_category);
db.category.hasMany(db.pet, { foreignKey: 'categoryId' });
db.pet.belongsTo(db.category);
//user
db.user = require('./models/user')(sequelize, Sequelize);
//pet_adoption
db.adoption_form = require('./models/adoption_form')(sequelize, Sequelize);
//association with user
db.user.hasMany(db.adoption_form, { foreignKey: 'userId' });
db.adoption_form.belongsTo(db.user);
//association with pet
db.pet.hasMany(db.adoption_form, { foreignKey: 'petId' });
db.adoption_form.belongsTo(db.pet);

module.exports = db;