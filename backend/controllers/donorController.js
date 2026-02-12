const { Op } = require('sequelize');
const { User } = require('../models');

// Get all available donors, optionally filtered by district and blood group
const getDonors = async (req, res) => {
  try {
    const { district, blood_group } = req.query;
    
    const where = {
      is_donor: true,
      available: true
    };
    
    if (district) {
      where.district = { [Op.like]: `%${district}%` };
    }
    
    if (blood_group) {
      where.blood_group = blood_group;
    }

    const donors = await User.findAll({
      where,
      attributes: ['id', 'name', 'email', 'phone', 'blood_group', 'district'],
      order: [['name', 'ASC']]
    });

    res.json({ donors });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all unique districts that have donors
const getDistricts = async (req, res) => {
  try {
    const results = await User.findAll({
      where: {
        is_donor: true,
        available: true,
        district: { [Op.ne]: null }
      },
      attributes: ['district'],
      group: ['district'],
      order: [['district', 'ASC']]
    });

    const districts = results.map(r => r.district).filter(Boolean);
    res.json({ districts });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getDonors, getDistricts };
