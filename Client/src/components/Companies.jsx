import { useState } from "react";
import { useData } from "../DataContext";
import OneCompany from "./OneCompany";

const Companies = () => {
  const { companies, addCompany } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCompany, setNewCompany] = useState({
    name: "",
    city: "",
    foundedYear: "",
  });

  const handleAddCompany = async (e) => {
    e.preventDefault();
    await addCompany(newCompany);
    setNewCompany({ name: "", city: "", foundedYear: "" });
    setShowAddForm(false);
  };

  return (
    <div>
      <div>
        <div>
          <h1>Car Companies</h1>
        </div>

        {/* Controls */}
        <div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn btn-primary"
          >
            Add
          </button>
        </div>

        {/* Add Company  */}
        {showAddForm && (
          <div>
            <div>
              <h3>Add New Company</h3>
              <form onSubmit={handleAddCompany}>
                <div>
                  <div>
                    <label>Company Name:</label>
                    <input
                      type="text"
                      value={newCompany.name}
                      onChange={(e) =>
                        setNewCompany({ ...newCompany, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label>City:</label>
                    <input
                      type="text"
                      value={newCompany.city}
                      onChange={(e) =>
                        setNewCompany({ ...newCompany, city: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label>Founded Year:</label>
                    <input
                      type="number"
                      value={newCompany.foundedYear}
                      onChange={(e) =>
                        setNewCompany({
                          ...newCompany,
                          foundedYear: parseInt(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <button type="submit" className="btn btn-primary">
                    Add Company
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div>
          {companies.map((company) => (
            <OneCompany key={company.id} company={company} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Companies;
