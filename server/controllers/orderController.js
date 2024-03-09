// const {Order, Medicine} = require('../models/models')
// class OrderController {
//     async create(req, res) {
//         const {name, email, phone, address} = req.body
//         const order =   await Order.create({name, email, phone, address})
//         return res.json(order)
//     }
//
// }
//
// module.exports = new OrderController()

const pool = require('../db');

class OrderController {
    async create(req, res) {
        const { name, email, phone, address } = req.body;
        try {
            const query = {
                text: 'INSERT INTO orders (name, email, phone, address) VALUES ($1, $2, $3, $4) RETURNING *',
                values: [name, email, phone, address]
            };
            const result = await pool.query(query);
            return res.status(201).json(result.rows[0]);
        } catch (error) {
            console.error('Error creating order:', error);
            return res.status(500).json({ error: 'Failed to create order' });
        }
    }
}

module.exports = new OrderController();
