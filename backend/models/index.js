const sequelize = require('../config/database');
const User = require('./user');

// Export sequelize and models
module.exports = {
  sequelize,
  User
};
