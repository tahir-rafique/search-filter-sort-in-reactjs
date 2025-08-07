import footerData from "../../api/footerApi.json";
import { IoLocation } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMarkEmailRead } from "react-icons/md";

const footerIcon = {
  MdPlace: <IoLocation size={37} color={"blue"} />,
  MdPhone: <FaPhoneAlt size={30} color={"blue"} />,
  MdEmail: <MdOutlineMarkEmailRead size={37} color={"blue"} />,
};

export const Footer = () => {
  return (
    <footer className=" flex justify-between py-5" aria-label="footer">
      {footerData.map((item, idx) => {
        const { icon, title, details } = item;
        return (
          <div key={idx} className=" flex gap-3 items-center">
            <div>{footerIcon[icon]} </div>
            <div className=" flex flex-col">
              <p className=" font-bold">{title}</p>
              <p className=" font-light text-gray-400">{details}</p>
            </div>
          </div>
        );
      })}
    </footer>
  );
};
