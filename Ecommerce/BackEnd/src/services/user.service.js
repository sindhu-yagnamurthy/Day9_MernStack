const userModel = require('../models/user.model');

const createUser = async (userData) => {
    if (!userData.name) {
        throw new Error('User name is required');
    }

    // Default every new user to the "customer" role unless explicitly
    // set to "admin". This is the only thing that distinguishes an
    // admin from a regular customer in this app (no login/auth).
    const role = userData.role === 'admin' ? 'admin' : 'customer';

    return await userModel.createUser({ ...userData, role });
};

const getAllUsers = async () => {
    return await userModel.getAllUsers();
};

const getUserById = async (id) => {
    return await userModel.getUserById(id);
};

const updateUser = async (id, data) => {
    return await userModel.updateUser(id, data);
};

const deleteUser = async (id) => {
    return await userModel.deleteUser(id);
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };