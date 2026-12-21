import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import trello from "../assets/trello.svg";

const MainLayout = () => {
  return (
    <>
      <nav
        style={{
          backgroundColor: "#93c5fd",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          boxShadow:
            "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Link to="">
          <img
            className="ml-5 h-20 w-auto"
            style={{
              marginLeft: "1.25rem",
              height: "5rem",
              width: "auto",
              display: "block",
            }}
            src={trello}
          />
        </Link>
      </nav>
      <Outlet />
    </>
  );
};

export default MainLayout;
