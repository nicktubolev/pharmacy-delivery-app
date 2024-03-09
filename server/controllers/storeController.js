// const {Store} = require('../models/models')
//
// class StoreController {
//
//     async create(req, res) {
//         const {name} = req.body
//         const store =   await Store.create({name})
//         return res.json(store)
//     }
//
//     async getAll(req, res){
//         const stores = await Store.findAll()
//         return res.json(stores)
//     }
//
// }
//
// module.exports = new StoreController()

const pool = require('../db');

class StoreController {
    async create(req, res) {
        const { name } = req.body;
        try {
            const query = {
                text: 'INSERT INTO stores (name) VALUES ($1) RETURNING *',
                values: [name]
            };
            const result = await pool.query(query);
            return res.status(201).json(result.rows[0]);
        } catch (error) {
            console.error('Error creating store:', error);
            return res.status(500).json({ error: 'Failed to create store' });
        }
    }

    async getAll(req, res) {
        try {
            const query = 'SELECT * FROM stores';
            const result = await pool.query(query);
            return res.json(result.rows);
        } catch (error) {
            console.error('Error fetching stores:', error);
            return res.status(500).json({ error: 'Failed to fetch stores' });
        }
    }
}

module.exports = new StoreController();
