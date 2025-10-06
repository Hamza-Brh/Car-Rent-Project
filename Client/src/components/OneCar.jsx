import { useData } from "../DataContext";

const OneCar = ({ car }) => {
  const { deleteCar } = useData();

  return (
    <div className="card">
      <div>
        <img src={car.image} alt={car.model} />
        <div className="flex items-center justify-center"></div>
      </div>
      <div>
        <h3>{car.model}</h3>
        <div>
          <p>
            <span>Year:</span> {car.year}
          </p>
          <p>
            <span>Price per day:</span> ${car.pricePerDay}
          </p>
        </div>
        <button onClick={() => deleteCar(car.id)} className="btn btn-danger">
          Delete Car
        </button>
      </div>
    </div>
  );
};

export default OneCar;
