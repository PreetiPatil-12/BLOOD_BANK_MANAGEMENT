import { FaTint } from "react-icons/fa";

function Navbar() {
    return (
        <div className="navbar">

            <div className="navbar-left">
                <FaTint className="logo-icon" />
                <h2>Blood Bank Management System</h2>
            </div>

            <div className="navbar-right">
                <span>Welcome</span>
            </div>

        </div>
    );
}

export default Navbar;