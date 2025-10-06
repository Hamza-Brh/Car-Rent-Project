import { useData } from "../DataContext";

export default ({ company }) => {
  const { deleteCompany } = useData();
  return (
    <div className="card">
      <div className="card-body">
        <h3>{company.name}</h3>
        <p>City: {company.city}</p>
        <p>Founded: {company.foundedYear}</p>
        <button
          onClick={() => deleteCompany(company.id)}
          className="btn btn-danger"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
