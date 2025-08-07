import { useEffect, useState, useTransition } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleCountryData } from "../../api/postApi";
import { Loader } from "./Loader";

export default function CountryDetails() {
  const [singleCountry, setSingleCountry] = useState();
  const params = useParams();
  const [isPending, startTransition] = useTransition();

  const navigate = useNavigate();

  useEffect(() => {
    startTransition(async () => {
      const res = await getSingleCountryData(params.id);
      // console.log(data, 'single countyr---------->')
      if (res.status === 200) {
        setSingleCountry(res.data[0]);
      }
    });
  }, []);

  console.log("Single Country  data using getApi  -------->", singleCountry);

  if (isPending) return <Loader />;

  return (
    <section className="bg-gray-400 py-5">
      <div className="px-5">
        <img
          src={singleCountry?.flags?.png}
          alt={"img"}
          className="h-[200px] w-[300px] aspect-square"
        />
        <div className=" flex flex-col gap-1 py-2">
          <p className=" font-medium lg:text-xl">
            {" "}
            <strong className=" text-gray-500">Country Name:</strong>{" "}
            {params.id}
          </p>
          <p className=" font-medium lg:text-xl">
            {" "}
            <strong className=" text-gray-500">Capital:</strong>{" "}
            {singleCountry?.capital[0]}
          </p>

          <p className="font-medium lg:text-xl">
            <strong className="text-gray-500">Currency: </strong>
            {singleCountry?.currencies
              ? Object.values(singleCountry.currencies).map((currency, idx) => (
                  <span key={idx}>
                    {currency.name} ({currency.symbol})
                    {idx < Object.values(singleCountry.currencies).length - 1 &&
                      ", "}
                  </span>
                ))
              : "No currency available"}
          </p>

          <p className="font-medium lg:text-xl">
            <strong className="text-gray-500">Language: </strong>
            {singleCountry?.languages
              ? Object.values(singleCountry.languages).join(", ")
              : "No languages available"}
          </p>
          <p className=" font-medium lg:text-xl">
            {" "}
            <strong className=" text-gray-500">Region:</strong>{" "}
            {singleCountry?.region}
          </p>
          <p className=" font-medium lg:text-xl">
            {" "}
            <strong className=" text-gray-500">SubRegion:</strong>{" "}
            {singleCountry?.subregion}
          </p>
        </div>
      </div>

      <button
        onClick={() => navigate(-1)}
        className=" border px-6 py-2  rounded-md m-4 cursor-pointer"
      >
        Go back
      </button>
    </section>
  );
}
