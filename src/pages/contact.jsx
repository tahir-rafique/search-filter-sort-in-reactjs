export const Contact = () => {
  const handleFormSubmit = (formData) => {
    //    formData & formData.entries introduced in react 19,
    //    formData is an api which automatically get data from the Form inputs wihtout any efforts.
    //    console.log(formData.entries());
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };
  return (
    <section className=" flex flex-col gap-5 py-5 " aria-label="contact-page">
      <h1 className=" text-xl lg:text-4xl text-center capitalize">
        {" "}
        Contact Us
      </h1>

      <form
        action={handleFormSubmit}
        className=" flex flex-col gap-14 w-full max-w-[600px] mx-auto"
      >
        <div className=" flex flex-col gap-4">
          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            required
            autoComplete="off"
            className="w-full border p-2 rounded-md"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            autoComplete="off"
            className="w-full border p-2 rounded-md"
          />

          <textarea
            name="message"
            rows={6}
            placeholder="Enter your message"
            autoComplete="off"
            required
            className="w-full border p-2 rounded-md"
          ></textarea>
        </div>

        <button
          type="submit"
          value={"send"}
          className="bg-green-500 w-fit px-6 py-2 rounded-2xl mx-auto font-medium uppercase cursor-pointer"
        >
          send
        </button>
      </form>
    </section>
  );
};
