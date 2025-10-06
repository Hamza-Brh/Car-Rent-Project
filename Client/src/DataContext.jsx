import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Create Data Context
const DataContext = createContext();

// Custom hook to use Data Context
export const useData = () => {
  const context = useContext(DataContext);
  return context;
};

// Data Provider Component
export const DataProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [companies, setCompanies] = useState([]);

  // Base URL for API calls
  const url = "http://localhost:3080";

  // Fetch all cars
  const fetchCars = async () => {
    try {
      const response = await axios.get(`${url}/api/cars`);
      setCars(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Fetch all companies
  const fetchCompanies = async () => {
    try {
      const response = await axios.get(`${url}/api/companies`);
      setCompanies(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Add a car
  const addCar = async (carData) => {
    try {
      const response = await axios.post(`${url}/api/cars/add`, carData);
      setCars([...cars, response.data]);
    } catch (err) {
      console.log(err);
    }
  };

  // Delete a car
  const deleteCar = async (carId) => {
    try {
      await axios.delete(`${url}/api/cars/${carId}`);
      fetchCars();
    } catch (err) {
      console.log(err);
    }
  };

  // Filter cars by company
  const filterCarsByCompany = async (companyName) => {
    try {
      if (!companyName) {
        await fetchCars();
        return;
      }
      const response = await axios.get(
        `${url}/api/cars/filter?companyName=${companyName}`
      );
      setCars(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Add a company
  const addCompany = async (companyData) => {
    try {
      const response = await axios.post(
        `${url}/api/companies/add`,
        companyData
      );
      setCompanies([...companies, response.data]);
    } catch (err) {
      console.log(err);
    }
  };

  // Delete a company
  const deleteCompany = async (companyId) => {
    try {
      await axios.delete(`${url}/api/companies/${companyId}`);
      setCompanies(companies.filter((company) => company.id !== companyId));
    } catch (err) {
      console.log(err);
    }
  };

  // Load data on component mount
  useEffect(() => {
    fetchCars();
    fetchCompanies();
  }, []);

  const value = {
    cars,
    companies,
    fetchCars,
    fetchCompanies,
    addCar,
    deleteCar,
    filterCarsByCompany,
    addCompany,
    deleteCompany,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
