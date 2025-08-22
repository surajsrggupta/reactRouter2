import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <>
      <nav>
        <ul>
          <NavLink
            to="/"
            //used when tailwind is present
            className={({ isActive }) =>
              isActive ? "text-white-500 font-bold" : "text-gray-700"
            }
          >
            <li>Home</li>
          </NavLink>
          <NavLink to="/Movie">
            <li>Movie</li>
          </NavLink>
          <NavLink
            to="/About"
            //inline css is used
            style={({ isActive }) => ({
              color: isActive ? "blue" : "",
              fontWeight: isActive ? "bold" : "",
            })}
          >
            <li>About</li>
          </NavLink>
          <NavLink to="/Contact">
            <li>Contact</li>
          </NavLink>
        </ul>
      </nav>
    </>
  );
}

export default Header;
