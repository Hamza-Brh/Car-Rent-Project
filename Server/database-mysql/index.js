const { Sequelize, DataTypes } = require("sequelize");
const config = require("./config");
const connectionInstance = new Sequelize("exam", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});
connectionInstance
  .authenticate()
  .then(() => console.log("established successfully"))
  .catch((err) => console.log(err));

// Define the CarCompany model
const CarCompany = connectionInstance.define(
  "CarCompany",
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    foundedYear: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  { timestamps: true }
);

// Define the Car model
const Car = connectionInstance.define(
  "Car",
  {
    model: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    pricePerDay: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    carCompanyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CarCompany,
        key: "id",
      },
    },
  },
  { timestamps: true }
);

// Define associations
CarCompany.hasMany(Car, { foreignKey: "carCompanyId" });
Car.belongsTo(CarCompany, { foreignKey: "carCompanyId" });
// Sync the model with the database(Run this only once to create tables)
/*connectionInstance
  .sync({ force: true })
  .then(() => {
    console.log("Database & tables created!");
  })
  .catch((error) => console.error("Error creating database & tables:", error));*/

// Export the connection instance and models
module.exports = { CarCompany, Car, connectionInstance };
