console.log("=== UPDATED ORDERS SERVICE LOADED ===");
const orderModel = require('../models/orders.model');

const createOrder = async (orderData) => {
    console.log("ORDERS SERVICE FILE LOADED");
    if (
        !orderData.customerName ||
        !orderData.productName ||
        !orderData.quantity
    ) {
        throw new Error(
            'Customer Name, Product Name and Quantity are required'
        );
    }

    return await orderModel.createOrder({
        customerName: orderData.customerName,
        productName: orderData.productName,
        quantity: Number(orderData.quantity),
        status: 'pending',
        createdAt: new Date(),
    });
};

const getAllOrders = async () => {
    return await orderModel.getAllOrders();
};

const getOrderById = async (id) => {
    return await orderModel.getOrderById(id);
};

const updateOrder = async (id, data) => {
    return await orderModel.updateOrder(id, {
        customerName: data.customerName,
        productName: data.productName,
        quantity: Number(data.quantity),
    });
};

const deleteOrder = async (id) => {
    return await orderModel.deleteOrder(id);
};

module.exports = {
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder,
};