// const {Medicine} = require('../models/models')
//
// class MedicineController {
//
//     async create(req, res) {
//         const {name, price, storeId, img } = req.body
//         const medicine =   await Medicine.create({name, price, storeId, img})
//         return res.json(medicine)
//     }
//
//     async getAll(req, res){
//         const {storeId} = req.query
//         let medicines
//         if(!storeId) {
//             medicines = await Medicine.findAll({})
//         }
//
//         if (storeId) {
//             medicines = await Medicine.findAll({where: {storeId}})
//         }
//
//         return res.json(medicines)
//
//     }
//
//     async getOne(req, res){
//         const {id} = req.params
//         const medicine = await Medicine.findOne(
//             {
//                 where: {id}
//             },
//         )
//         return res.json(medicine)
//     }
// }
//
// module.exports = new MedicineController()

const pool = require('../db');

class MedicineController {
    async create(req, res) {
        const { name, price, storeId, img } = req.body;
        try {
            const query = {
                text: 'INSERT INTO medicines (name, price, store_id, img) VALUES ($1, $2, $3, $4) RETURNING *',
                values: [name, price, storeId, img]
            };
            const result = await pool.query(query);
            return res.status(201).json(result.rows[0]);
        } catch (error) {
            console.error('Error creating medicine:', error);
            return res.status(500).json({ error: 'Failed to create medicine' });
        }
    }

    async getAll(req, res) {
        const { storeId } = req.query;
        try {
            let query;
            if (!storeId) {
                query = 'SELECT * FROM medicines';
            } else {
                query = {
                    text: 'SELECT * FROM medicines WHERE "medicines.storeid" = $1',
                    values: [storeId]
                };

                console.log(storeId)
            }
            const result = await pool.query(query);
            return res.json(result.rows);
        } catch (error) {
            console.error('Error fetching medicines:', error);
            return res.status(500).json({ error: 'Failed to fetch medicines' });
        }
    }

    async getOne(req, res) {
        const { id } = req.params;
        try {
            const query = {
                text: 'SELECT * FROM medicines WHERE id = $1',
                values: [id]
            };
            const result = await pool.query(query);
            if (result.rows.length === 0) {
                return res.status(404).json({ error: 'Medicine not found' });
            }
            return res.json(result.rows[0]);
        } catch (error) {
            console.error('Error fetching medicine:', error);
            return res.status(500).json({ error: 'Failed to fetch medicine' });
        }
    }
}

module.exports = new MedicineController();
