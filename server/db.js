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


// const { Sequelize } = require('sequelize');
//
// const sequelize = new Sequelize("postgresql://postgres:pwtPLtQbeoqggLJJbHMzpTjyZxjNaIXz@viaduct.proxy.rlwy.net:41377/railway");
//
// module.exports = sequelize;

// const { Sequelize } = require('sequelize');
//
// const sequelize = new Sequelize('postgresql://postgres:pwtPLtQbeoqggLJJbHMzpTjyZxjNaIXz@viaduct.proxy.rlwy.net:41377/railway', {
//     dialect: 'postgres',
// });
//
// module.exports = sequelize;


const { Pool } = require('pg');

// Database URL
const DATABASE_URL = 'postgresql://postgres:pwtPLtQbeoqggLJJbHMzpTjyZxjNaIXz@viaduct.proxy.rlwy.net:41377/railway';

// Create a connection pool
const pool = new Pool({
    connectionString: DATABASE_URL,
    ssl: { rejectUnauthorized: false } // Add this line if you're connecting over SSL
});

// Handling errors
pool.on('error', (err, client) => {
    console.error('Error:', err);
});

module.exports = pool;
