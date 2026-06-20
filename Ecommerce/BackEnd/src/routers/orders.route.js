const express = require('express');
const orderHandler = require('../handlers/orders.handler');

const router = express.Router();    

router.post('/', orderHandler.createOrder);
router.get('/', orderHandler.getAllOrders);
router.get('/:id', orderHandler.getOrderById);
router.put('/:id', orderHandler.updateOrder);
router.delete('/:id', orderHandler.deleteOrder);

module.exports = router;