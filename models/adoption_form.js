
module.exports=(sequelize,Sequelize)=>
{
    //admin table name
    var adoption_form=sequelize.define('adoption_form',{
        id:{type:Sequelize.INTEGER,primaryKey:true,autoIncrement:true},//primary key
        first_name:{type:Sequelize.STRING,allowNull:false}, //name email age column name
        last_name:{type:Sequelize.STRING,allowNull:false},
        age:{type:Sequelize.INTEGER,allowNull:false},
        address1:{type:Sequelize.STRING,allowNull:false},
        address2:{type:Sequelize.STRING,allowNull:false},
        state:{type:Sequelize.STRING,allowNull:false},
        city:{type:Sequelize.STRING,allowNull:false},
        postal:{type:Sequelize.STRING,allowNull:false},
        phone1:{type:Sequelize.STRING,allowNull:false},
        phone2:{type:Sequelize.STRING,allowNull:false},
        email:{type:Sequelize.STRING,allowNull:false},
        livingIn:{type:Sequelize.STRING,allowNull:false},
        fencedYard:{type:Sequelize.STRING,allowNull:false},
        hours_spends_by_pet_alone:{type:Sequelize.STRING,allowNull:false},
        home_activity_level:{type:Sequelize.STRING,allowNull:false},
        household_have_allergies_to_animals:{type:Sequelize.STRING,allowNull:false},
        family_agreeable_to_adopt:{type:Sequelize.STRING,allowNull:false},
        fullname1:{type:Sequelize.STRING,allowNull:false},
        email1:{type:Sequelize.STRING,allowNull:false},
        phone3:{type:Sequelize.STRING,allowNull:false},
        address3:{type:Sequelize.STRING,allowNull:false},
        fullname2:{type:Sequelize.STRING,allowNull:false},
        email2:{type:Sequelize.STRING,allowNull:false},
        phone4:{type:Sequelize.STRING,allowNull:false},
        address4:{type:Sequelize.STRING,allowNull:false},
        userId:{
            type:Sequelize.INTEGER,allowNull:false,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        petId:{
            type:Sequelize.INTEGER,allowNull:false,
            references: {
                model: 'pets',
                key: 'id'
            }
        },
        adoption_status:{type:Sequelize.STRING,defaultValue:'pending'},
    })
    return adoption_form;
}