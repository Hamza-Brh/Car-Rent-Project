import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="flex justify-between items-center">
          <Link to="/">Car Rental</Link>
          <div>
            <Link to="/cars" className="btn">
              Cars
            </Link>
            <Link to="/companies" className="btn">
              Companies
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
