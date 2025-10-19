import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import userImg from "../../../public/user.png";
import { AuthContext } from "../../provider/AuthProvider";

const Header = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesRef = useRef(null);

  // Close when clicking outside or pressing Esc
  useEffect(() => {
    const onClickOutside = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setIsServicesOpen(false);
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  const navLink = ({ isActive }) =>
    `px-3 py-2 rounded-md ${isActive ? "font-semibold text-rose-600" : ""}`;

  return (
    <div className="navbar bg-base-100 shadow-sm z-50 sticky top-0">
      {/* Left */}
      <div className="navbar-start">
        {/* Mobile hamburger */}
        <button
          type="button"
          className="btn btn-ghost lg:hidden"
          onClick={() => setIsMobileOpen((s) => !s)}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <Link to="/" className="text-xl text-rose-600 font-bold">NextStep</Link>
      </div>

      {/* Center (desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 items-center">
          <li>
            <NavLink to="/" className={navLink}>Home</NavLink>
          </li>

          {/* Controlled dropdown */}
          <li className="relative" ref={servicesRef}>
            <button
              type="button"
              className="px-3 py-2 rounded-md inline-flex items-center gap-2 hover:bg-base-200 focus:outline-none"
              onClick={() => setIsServicesOpen((s) => !s)}
              aria-haspopup="menu"
              aria-expanded={isServicesOpen}
            >
              Services
              <svg
                className={`w-4 h-4 transition-transform ${isServicesOpen ? "rotate-180" : ""}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {/* IMPORTANT: anchor below button with top-full, then add gap via mt-2 */}
            {isServicesOpen && (
              <ul
                role="menu"
                className="absolute left-0 top-full mt-2 w-56 p-2 bg-base-100 rounded-lg shadow-lg z-[60]"
              >
                <li>
                  <NavLink
                    to="/services/students"
                    className="px-3 py-2 rounded-md hover:bg-base-200 block"
                    onClick={() => setIsServicesOpen(false)}
                  >
                    Students
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/graduates"
                    className="px-3 py-2 rounded-md hover:bg-base-200 block"
                    onClick={() => setIsServicesOpen(false)}
                  >
                    Graduates
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/working"
                    className="px-3 py-2 rounded-md hover:bg-base-200 block"
                    onClick={() => setIsServicesOpen(false)}
                  >
                    Working Professionals
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          <li>
            <NavLink to="/about" className={navLink}>About Us</NavLink>
          </li>
        </ul>
      </div>

      {/* Right */}
      <div className="navbar-end flex gap-2 items-center">
        <div>
          {
            user && user?.email ?
              <div>
                <img className="w-10 rounded-full" src={user?.photoURL} alt="" />
                <p>{user.displayName}</p>
              </div> : <img src={userImg} alt="" />
          }
        </div>
        {
          user && user?.email ?
            <button onClick={logOut} className='btn btn-neutral'>LogOut</button>
            :
            <Link to="/auth/login" className='btn btn-neutral'>Login</Link>
        }

      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-full bg-base-100 border-t border-base-200 lg:hidden"
        >
          <ul className="menu p-2">
            <li>
              <NavLink to="/" className={navLink} onClick={() => setIsMobileOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <details>
                <summary className="px-3 py-2 rounded-md">Services</summary>
                <ul className="p-2">
                  <li>
                    <NavLink to="/services/students" onClick={() => setIsMobileOpen(false)}>
                      Students
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/services/graduates" onClick={() => setIsMobileOpen(false)}>
                      Graduates
                    </NavLink>
                  </li>
                  <li>
                    <NavLink to="/services/working" onClick={() => setIsMobileOpen(false)}>
                      Working Professionals
                    </NavLink>
                  </li>
                </ul>
              </details>
            </li>
            <li>
              <NavLink to="/about" className={navLink} onClick={() => setIsMobileOpen(false)}>
                About Us
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Header;
