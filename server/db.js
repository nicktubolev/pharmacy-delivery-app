// const {Sequelize} = require('sequelize')
//
// const proConfig = {
//     connectionString: process.env.DATABASE_URL
// }
//
// module.exports = new Sequelize(
//     process.env.DB_NAME,
//     process.env.DB_USER,
//     process.env.DB_PASSWORD,
//     {
//         dialect: 'postgres',
//         host: process.env.DB_HOST,
//         port: process.env.DB_PORT
//     }
// )

// const { Sequelize } = require('sequelize');
//
// const proConfig = {
//     connectionString: process.env.DATABASE_URL
// };
//
// let sequelize;
//
// if (process.env.NODE_ENV === 'production') {
//
//     sequelize = new Sequelize(proConfig.connectionString, {
//         dialect: 'postgres',
//         protocol: 'postgres',
//         logging: false
//     });
// } else {
//
//     sequelize = new Sequelize(
//         process.env.DB_NAME,
//         process.env.DB_USER,
//         process.env.DB_PASSWORD,
//         {
//             dialect: 'postgres',
//             host: process.env.DB_HOST,
//             port: process.env.DB_PORT
//         }
//     );
// }
//
// module.exports = sequelize;


const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL || `postgres://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);

module.exports = sequelize;
