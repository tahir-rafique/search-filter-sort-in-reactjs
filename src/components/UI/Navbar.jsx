import { NavLink } from "react-router-dom";

const navLinks = [
  { label: "Home", link: "/" },
  { label: "About", link: "/about" },
  { label: "Contact", link: "/contact" },
  { label: "Country", link: "/country" },
];

export const Navbar = () => {
  return (
    <section
      className="flex justify-between items-center py-3 px-2 bg-blue-300 "
      aria-label="Navbar"
    >
      <NavLink to={"/"} className=" text-2xl font-bold underline">
        MyLogo
      </NavLink>

      <ul className=" flex items-center gap-4">
        {navLinks.map((item, idx) => (
          <li key={idx}>
            <NavLink to={item.link} className={""}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
};
