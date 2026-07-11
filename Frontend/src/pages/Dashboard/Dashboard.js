import DashboardCard from "../../components/DashboardCard";

import {
    FaUsers,
    FaUserFriends,
    FaTint,
    FaHospital,
    FaClipboardList,
    FaCalendarAlt
} from "react-icons/fa";

function Dashboard() {

    // Dummy data (replace with API calls later)

    const dashboardData = {
        users: 12,
        donors: 48,
        bloodUnits: 165,
        hospitals: 9,
        requests: 6,
        camps: 3
    };

    const recentDonations = [
        {
            id: 1,
            donor: "Rahul Sharma",
            group: "A+",
            units: 1
        },
        {
            id: 2,
            donor: "Priya Singh",
            group: "O+",
            units: 2
        },
        {
            id: 3,
            donor: "Amit Kumar",
            group: "B+",
            units: 1
        }
    ];

    const recentRequests = [
        {
            id: 1,
            hospital: "City Hospital",
            group: "A+",
            units: 2
        },
        {
            id: 2,
            hospital: "Apollo Hospital",
            group: "O-",
            units: 1
        },
        {
            id: 3,
            hospital: "Care Hospital",
            group: "AB+",
            units: 3
        }
    ];

    return (

        <div>

            <h1 className="page-title">
                Dashboard
            </h1>

            <div className="dashboard-grid">

                <DashboardCard
                    title="Total Users"
                    value={dashboardData.users}
                    icon={<FaUsers />}
                    color="#2563eb"
                />

                <DashboardCard
                    title="Total Donors"
                    value={dashboardData.donors}
                    icon={<FaUserFriends />}
                    color="#059669"
                />

                <DashboardCard
                    title="Blood Units"
                    value={dashboardData.bloodUnits}
                    icon={<FaTint />}
                    color="#dc2626"
                />

                <DashboardCard
                    title="Hospitals"
                    value={dashboardData.hospitals}
                    icon={<FaHospital />}
                    color="#7c3aed"
                />

                <DashboardCard
                    title="Pending Requests"
                    value={dashboardData.requests}
                    icon={<FaClipboardList />}
                    color="#ea580c"
                />

                <DashboardCard
                    title="Blood Camps"
                    value={dashboardData.camps}
                    icon={<FaCalendarAlt />}
                    color="#0891b2"
                />

            </div>

            <div className="dashboard-tables">

                <div className="dashboard-table">

                    <h2>Recent Donations</h2>

                    <table>

                        <thead>

                            <tr>
                                <th>Donor</th>
                                <th>Blood Group</th>
                                <th>Units</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                recentDonations.map((item) => (

                                    <tr key={item.id}>

                                        <td>{item.donor}</td>
                                        <td>{item.group}</td>
                                        <td>{item.units}</td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                </div>

                <div className="dashboard-table">

                    <h2>Recent Requests</h2>

                    <table>

                        <thead>

                            <tr>
                                <th>Hospital</th>
                                <th>Blood Group</th>
                                <th>Units</th>
                            </tr>

                        </thead>

                        <tbody>

                            {
                                recentRequests.map((item) => (

                                    <tr key={item.id}>

                                        <td>{item.hospital}</td>
                                        <td>{item.group}</td>
                                        <td>{item.units}</td>

                                    </tr>

                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;