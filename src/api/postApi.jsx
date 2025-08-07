import axios from "axios";

// create instence of api (baseUrl), then store in a variable.
const api = axios.create({
  baseURL: "https://restcountries.com/v3.1",
});

//  functions

// HTTP GET METHOD
export const getCountryData = () => {
  return api.get("/all?fields=name,population,region,capital,flags");
};

// HTTP GET METHOD for single country data
export const getSingleCountryData = (name) => {
  return api.get(
    `/name/${name}?fullTexttrue&fields=languages,capital,region,subregion,tld,currencies,languages,borders,flags`,
  );
};
