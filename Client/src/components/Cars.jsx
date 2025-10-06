import { useState } from "react";
import { useData } from "../DataContext";
import OneCar from "./OneCar";

const Cars = () => {
  const { cars, companies, fetchCars, addCar, filterCarsByCompany } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("");
  const [newCar, setNewCar] = useState({
    model: "",
    year: "",
    pricePerDay: "",
    image: "",
    carCompanyId: "",
  });

  const handleAddCar = async (e) => {
    e.preventDefault();
    await addCar(newCar);
    setNewCar({
      model: "",
      year: "",
      pricePerDay: "",
      image: "",
      carCompanyId: "",
    });
    setShowAddForm(false);
  };

  const handleFilterChange = (e) => {
    const companyName = e.target.value;
    setSelectedCompany(companyName);
    filterCarsByCompany(companyName);
  };

  const resetFilter = () => {
    setSelectedCompany("");
    fetchCars();
  };

  return (
    <div>
      <div>
        <div>
          <h1>Available Cars</h1>
        </div>

        {/* Controls */}
        <div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            Add
          </button>

          <div>
            <label>Filter by Company:</label>
            <select value={selectedCompany} onChange={handleFilterChange}>
              <option value="">All Companies</option>
              {companies.map((company) => (
                <option key={company.id} value={company.name}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Add Car Form */}
        {showAddForm && (
          <div>
            <div>
              <h3>Add New Car</h3>
              <form onSubmit={handleAddCar}>
                <div>
                  <div>
                    <label>Model:</label>
                    <input
                      type="text"
                      value={newCar.model}
                      onChange={(e) =>
                        setNewCar({ ...newCar, model: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label>Year:</label>
                    <input
                      type="number"
                      value={newCar.year}
                      onChange={(e) =>
                        setNewCar({ ...newCar, year: parseInt(e.target.value) })
                      }
                    />
                  </div>
                  <div>
                    <label>Price per Day ($):</label>
                    <input
                      type="number"
                      value={newCar.pricePerDay}
                      onChange={(e) =>
                        setNewCar({
                          ...newCar,
                          pricePerDay: parseFloat(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label>Image URL:</label>
                    <input
                      type="url"
                      value={newCar.image}
                      onChange={(e) =>
                        setNewCar({ ...newCar, image: e.target.value })
                      }
                      placeholder="image link"
                    />
                  </div>
                  <div>
                    <label>Company:</label>
                    <select
                      value={newCar.carCompanyId}
                      onChange={(e) =>
                        setNewCar({
                          ...newCar,
                          carCompanyId: parseInt(e.target.value),
                        })
                      }
                    >
                      <option value="">Select Company</option>
                      {companies.map((company) => (
                        <option key={company.id} value={company.id}>
                          {company.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <button type="submit" className="btn btn-primary">
                    Add Car
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Cars Show */}

        <div>
          <div></div>
        </div>

        <div>
          {cars.map((car) => (
            <OneCar key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cars;
