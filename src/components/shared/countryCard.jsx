import { NavLink } from "react-router-dom";

export default function CountryCard({ data }) {
  const { name, capital, flags, population, region } = data;
  return (
    <div className=" border p-5 py-6 rounded-md border-gray-500 shadow-md flex flex-col justify-between gap-4 w-full max-w-[350px] h-full ">
      <img
        src={flags.png}
        alt={flags.alt}
        className="h-[200px] w-[300px] aspect-square"
      />
      <div className=" flex flex-col gap-1 py-2">
        <p className=" font-medium lg:text-xl">
          {" "}
          <strong className=" text-gray-500">Country Name:</strong>{" "}
          {name.common}
        </p>
        <p className=" font-medium lg:text-xl">
          {" "}
          <strong className=" text-gray-500"> Population:</strong> {population}
        </p>
        <p className=" font-medium lg:text-xl">
          {" "}
          <strong className=" text-gray-500">Capital:</strong> {capital[0]}
        </p>
        <p className=" font-medium lg:text-xl">
          {" "}
          <strong className=" text-gray-500">Region:</strong> {region}
        </p>
      </div>

      <NavLink to={`/country/${name.common}`}>
        <button className=" cursor-pointer border rounded-xl p-3">
          Read More
        </button>
      </NavLink>
    </div>
  );
}
