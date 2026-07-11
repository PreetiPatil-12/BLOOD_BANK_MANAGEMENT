import {
    FaHome,
    FaUsers,
    FaUserFriends,
    FaHandHoldingMedical,
    FaVial,
    FaBoxes,
    FaHospital,
    FaClipboardList,
    FaUserTie,
    FaExclamationTriangle,
    FaCalendarAlt
} from "react-icons/fa";

const menu = [
    {
        name: "Dashboard",
        path: "/",
        icon: FaHome
    },
    {
        name: "Users",
        path: "/users",
        icon: FaUsers
    },
    {
        name: "Donors",
        path: "/donors",
        icon: FaUserFriends
    },
    {
        name: "Donations",
        path: "/donations",
        icon: FaHandHoldingMedical
    },
    {
        name: "Tests",
        path: "/tests",
        icon: FaVial
    },
    {
        name: "Inventory",
        path: "/inventory",
        icon: FaBoxes
    },
    {
        name: "Hospitals",
        path: "/hospitals",
        icon: FaHospital
    },
    {
        name: "Requests",
        path: "/requests",
        icon: FaClipboardList
    },
    {
        name: "Staff",
        path: "/staff",
        icon: FaUserTie
    },
    {
        name: "Issues",
        path: "/issues",
        icon: FaExclamationTriangle
    },
    {
        name: "Camps",
        path: "/camps",
        icon: FaCalendarAlt
    }
];

export default menu;