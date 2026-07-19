import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";


const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useStoreContext();
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  return (
    <div className="sticky top-0 z-50 flex h-16 items-center border-b border-slate-300/70 bg-slate-900 shadow-sm">
      <div className="flex w-full items-center justify-between px-4 sm:px-8 lg:px-14">
        <Link to="/">
          <h1 className="mt-2 text-3xl font-bold italic text-white sm:mt-0">
            Linklytics
          </h1>
        </Link>
        <ul
          className={`absolute left-0 top-[62px] flex flex-col gap-4 px-4 pt-3 text-white transition-all duration-100 sm:static sm:mt-1 sm:flex sm:flex-row sm:items-center sm:gap-10 sm:pt-0 sm:shadow-none ${
            navbarOpen ? "h-fit pb-5" : "h-0 overflow-hidden"
          } sm:h-fit sm:w-fit sm:bg-transparent sm:px-0 ${
            navbarOpen ? "bg-slate-900" : "bg-slate-900"
          }`}
        >
          <li className="font-[500] transition-all duration-150 hover:text-white">
            <Link
              className={`${path === "/" ? "font-semibold text-white" : "text-slate-200"}`}
              to="/"
            >
              Home
            </Link>
          </li>
          <li className="font-[500] transition-all duration-150 hover:text-white">
            <Link
              className={`${path === "/about" ? "font-semibold text-white" : "text-slate-200"}`}
              to="/about"
            >
              About
            </Link>
          </li>
          {token && (
            <li className="font-[500] transition-all duration-150 hover:text-white">
              <Link
                className={`${path === "/dashboard" ? "font-semibold text-white" : "text-slate-200"}`}
                to="/dashboard"
              >
                Dashboard
              </Link>
            </li>
          )}
          {!token && (
            <Link to="/register">
              <li className="-ml-1 w-28 cursor-pointer rounded-md bg-white px-3 py-2 text-center font-semibold text-slate-900 shadow-sm transition-all duration-150 hover:bg-slate-100 sm:ml-0">
                SignUp
              </li>
            </Link>
          )}

          {token && (
            <button
              onClick={onLogOutHandler}
              className="-ml-1 w-28 cursor-pointer rounded-md bg-white px-3 py-2 text-center font-semibold text-slate-900 shadow-sm transition-all duration-150 hover:bg-slate-100 sm:ml-0"
            >
              LogOut
            </button>
          )}
        </ul>
        <button
          onClick={() => setNavbarOpen(!navbarOpen)}
          className="mt-2 flex items-center sm:hidden"
        >
          {navbarOpen ? (
            <RxCross2 className="text-3xl text-white" />
          ) : (
            <IoIosMenu className="text-3xl text-white" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;