import { NavLink } from "react-router-dom";
import menu from "../config/menu";

function Sidebar() {
    return (
        <div className="sidebar">
            <h2 className="sidebar-title">Blood Bank</h2>

            <ul>
                {menu.map((item) => {
                    const Icon = item.icon;

                    return (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    isActive ? "active-link" : ""
                                }
                            >
                                <Icon />
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default Sidebar;