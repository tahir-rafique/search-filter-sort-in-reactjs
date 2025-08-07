import countryData from "../api/countryData.json";
function cardComponent() {
  return (
    <>
      {countryData.map((item, idx) => (
        <div
          className="border px-3 py-5 rounded-2xl bg-cyan-800 hover:bg-gray-600 hover:cursor-pointer flex flex-col gap-3"
          key={idx}
        >
          <p>{item.countryName}</p>
          <p>
            {" "}
            <span className=" font-medium text-green-600 underline underline-offset-4">
              Capital:{" "}
            </span>{" "}
            {item.capital}
          </p>
          <p>
            {" "}
            <span className=" font-medium text-green-600 underline underline-offset-4">
              Population:{" "}
            </span>{" "}
            {item.population}
          </p>
          <p>
            {" "}
            <span className=" font-medium text-green-600 underline underline-offset-4">
              Interesting Fact:{" "}
            </span>{" "}
            {item.interestingFact}
          </p>
        </div>
      ))}
    </>
  );
}

export const About = () => {
  return (
    <section className=" flex flex-col gap-5 items-center py-5">
      <h1 className="text-xl lg:text-4xl text-center capitalize">
        {" "}
        Here are the interesting facts we&apos;re proud of
      </h1>
      <div className=" w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {cardComponent()}
      </div>
    </section>
  );
};
