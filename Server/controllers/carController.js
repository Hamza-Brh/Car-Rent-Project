const { Car, CarCompany } = require("../database-mysql/index");

const carController = {
  addCar: async (req, res) => {
    try {
      const newCar = await Car.create(req.body);
      res.status(201).json(newCar);
    } catch (err) {
      res.status(400).json(err);
    }
  },

  deleteCar: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Car.destroy({ where: { id } });
      res.status(200).json("Car deleted successfully");
    } catch (err) {
      res.status(400).json(err);
    }
  },

  getAllCars: async (req, res) => {
    try {
      const response = await Car.findAll();
      res.status(200).json(response);
    } catch (err) {
      res.status(400).json(err);
    }
  },

  getCarsByCompany: async (req, res) => {
    try {
      const { companyName } = req.query;
      const cars = await Car.findAll({
        include: [
          {
            model: CarCompany,
            where: { name: companyName },
            attributes: [],
          },
        ],
      });
      res.status(200).json(cars);
    } catch (err) {
      res.status(400).json(err);
    }
  },
};

module.exports = carController;
