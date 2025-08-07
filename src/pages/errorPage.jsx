import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  // useRouteError is new react-HOOK
  console.error(error);

  return (
    <div>
      <h1>Error Page</h1>
      <p>Oops! an Error there.</p>
      {error && <p>{error.data}</p>}
      {error && <p>Status: {error.status}</p>}
      {error && <p>StatusText: {error.statusText}</p>}
      <NavLink to={"/"}>Go Home</NavLink>
    </div>
  );
};
