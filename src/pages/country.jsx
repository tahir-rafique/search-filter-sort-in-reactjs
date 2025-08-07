import { useEffect, useState, useTransition } from "react";
import { Loader } from "../components/UI/Loader";
import { getCountryData } from "../api/postApi";
import CountryCard from "../components/shared/countryCard";
import SearchFilter from "../components/UI/SearchFilter";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState('all');

  // here is the main search logic

  const SearchCountryFnc = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLocaleLowerCase());
    }
    return country;

  }


  // here is the main search logic

  const filterCountryFnc = (country) => {
    if (filter === 'all') return country;
    return country.region === filter;
  }

  // search & filter  result combined and store in a variable.
  const filterCountries = countries.filter((country) => SearchCountryFnc(country) && filterCountryFnc(country));

  // console.log(search, filter);

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      // console.log('getApi data -------->', res)
      const data = res.data;
      countries// console.log(data)
      // console.log('getApi data -------->', data)
      setCountries(data);
    });
  }, []);

  // console.log("countries data using getApi  -------->", countries);

  if (isPending) return <Loader />;
  return (
    <section className="py-5" aria-label="country-page">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />
      <ul className=" grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-items-center">
        {/*  first we map on countires, but know we are mapping on filterCountries which has both Search and Filter property. */}
        {filterCountries.map((item, idx) => {
          return (
            <li key={idx}>
              <CountryCard data={item} />
            </li>
          );
        })}
      </ul>
    </section>
  );
};
