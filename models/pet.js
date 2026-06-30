
module.exports=(sequelize,Sequelize)=>
{
    //admin table name
    var pet=sequelize.define('pet',{
        id:{type:Sequelize.INTEGER,primaryKey:true,autoIncrement:true},//primary key
        name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        color:{type:Sequelize.STRING,allowNull:false},
        weight:{type:Sequelize.INTEGER,allowNull:false},
        age:{type:Sequelize.INTEGER,allowNull:false},
        gender:{type:Sequelize.STRING,allowNull:false},
        vaccinated:{type:Sequelize.STRING,allowNull:false},
        friendly_to_other_pets:{type:Sequelize.STRING,allowNull:false},
        children_friendly:{type:Sequelize.STRING,allowNull:false},
        is_available:{type:Sequelize.STRING,defaultValue:'Available'},
        about:{type:Sequelize.STRING,allowNull:false},
        subcategoryId:{
            type:Sequelize.INTEGER,allowNull:false,
            references: {
                model: 'subcategories',
                key: 'id'
            }
        },
        categoryId:{
            type:Sequelize.INTEGER,allowNull:false,
            references: {
                model: 'categories',
                key: 'id'
            }
        },
        photo:{type:Sequelize.STRING,allowNull:false},
    })
    return pet;
}