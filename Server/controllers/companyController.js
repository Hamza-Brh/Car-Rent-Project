const { CarCompany } = require("../database-mysql/index");

const companyController = {
  getAllCompanies: async (req, res) => {
    try {
      const response = await CarCompany.findAll();
      res.status(200).json(response);
    } catch (err) {
      res.status(400).json(err);
    }
  },

  addCompany: async (req, res) => {
    try {
      const response = await CarCompany.create(req.body);
      res.status(201).json(response);
    } catch (err) {
      res.status(400).json(err);
    }
  },

  deleteCompany: async (req, res) => {
    try {
      const { id } = req.params;
      const response = await CarCompany.destroy({ where: { id } });
      res.status(200).json("Company deleted successfully");
    } catch (err) {
      res.status(400).json(err);
    }
  },
};

module.exports = companyController;
