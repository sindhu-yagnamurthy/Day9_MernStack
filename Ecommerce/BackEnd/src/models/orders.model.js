const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");

const orderCollection = () => getDB().collection("orders");

const createOrder = async (orderData) => {
    return await orderCollection().insertOne(orderData);
}   

const getAllOrders = async (filter = {}) => {
    return await orderCollection().find(filter).toArray();
}

const getOrderById = async (id) => {
    return await orderCollection().findOne({ _id: new ObjectId(id) });
}   

const updateOrder = async (id, orderData) => {
    return await orderCollection().updateOne({ _id: new ObjectId(id) }, { $set: orderData });
}   

const deleteOrder = async (id) => {
    return await orderCollection().deleteOne({ _id: new ObjectId(id) });
}   

module.exports = { createOrder, getAllOrders, getOrderById, updateOrder, deleteOrder };