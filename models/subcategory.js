module.exports=(sequelize,Sequelize)=>
{
    //customer table name
    var subcategory=sequelize.define('subcategory',{
        id:{type:Sequelize.INTEGER,autoIncrement:true,primaryKey:true},
        name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        categoryId:{type:Sequelize.INTEGER,allowNull:false,
            references: {
                model: 'categories',
                key: 'id'
            }
            },
    })
    return subcategory;
}