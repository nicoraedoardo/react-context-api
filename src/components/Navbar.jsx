import { Link } from "react-router-dom";
import { useContext } from "react";
import { BudgetContext } from "../context/BudgetContext";

function Navbar() {
  const { budgetMode, setBudgetMode } = useContext(BudgetContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container d-flex justify-content-between align-items-center">
        <div>
          <Link className="navbar-brand me-3" to="/">
            MiniShop
          </Link>

          <Link className="nav-link d-inline text-white me-3" to="/">
            Home
          </Link>

          <Link className="nav-link d-inline text-white me-3" to="/chi-siamo">
            Chi Siamo
          </Link>

          <Link className="nav-link d-inline text-white" to="/prodotti">
            Prodotti
          </Link>
        </div>

        <button
          className="btn btn-warning"
          onClick={() => setBudgetMode(!budgetMode)}
        >
          {budgetMode ? "Disattiva Modalità Budget" : "Attiva Modalità Budget"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
