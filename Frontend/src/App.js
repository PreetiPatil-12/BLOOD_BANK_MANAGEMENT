import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard/Dashboard";

import Users from "./pages/Users/Users";
import UsersForm from "./pages/Users/UsersForm";

import Donors from "./pages/Donors/Donors";
import DonorsForm from "./pages/Donors/DonorsForm";

import Donations from "./pages/Donations/Donations";
import DonationsForm from "./pages/Donations/DonationsForm";

import Tests from "./pages/Tests/Tests";
import TestsForm from "./pages/Tests/TestsForm";

import Inventory from "./pages/Inventory/Inventory";
import InventoryForm from "./pages/Inventory/InventoryForm";

import Hospitals from "./pages/Hospitals/Hospitals";
import HospitalsForm from "./pages/Hospitals/HospitalsForm";

import Requests from "./pages/Requests/Requests";
import RequestsForm from "./pages/Requests/RequestsForm";

import Staff from "./pages/Staff/Staff";
import StaffForm from "./pages/Staff/StaffForm";

import Issues from "./pages/Issues/Issues";
import IssuesForm from "./pages/Issues/IssuesForm";

import Camps from "./pages/Camps/Camps";
import CampsForm from "./pages/Camps/CampsForm";

function App() {

    return (

        <BrowserRouter>

            <ToastContainer
                position="top-right"
                autoClose={3000}
            />

            <Routes>

                <Route path="/" element={<Layout />}>

                    <Route
                        index
                        element={<Dashboard />}
                    />

                    <Route
                        path="users"
                        element={<Users />}
                    />

                    <Route
                        path="users/add"
                        element={<UsersForm />}
                    />

                    <Route path="users/edit/:id"element={<UsersForm />}/>

                    <Route path="donors"element={<Donors/>}/>
                    <Route path="donors/add"element={<DonorsForm/>}/>
                    <Route path="donors/edit/:id"element={<DonorsForm/>}/>

                    <Route path="donations"element={<Donations />}/>
                    <Route path="donations/add"element={<DonationsForm />}/>
                    <Route path="donations/edit/:id"element={<DonationsForm />}/>

                    <Route path="tests"element={<Tests />}/>
                    <Route path="tests/add"element={<TestsForm />}/>
                    <Route path="tests/edit/:id"element={<TestsForm />}/>

                    <Route path="inventory"element={<Inventory />}/>
                    <Route path="inventory/add"element={<InventoryForm />}/>
                    <Route path="inventory/edit/:id"element={<InventoryForm />}/>

                    <Route path="hospitals"element={<Hospitals />}/>
                    <Route path="hospitals/add"element={<HospitalsForm />}/>
                    <Route path="hospitals/edit/:id"element={<HospitalsForm />}/>

                    <Route path="requests"element={<Requests />}/>
                    <Route path="requests/add"element={<RequestsForm />}/>
                    <Route path="requests/edit/:id"element={<RequestsForm />}/>

                    <Route path="staff"element={<Staff />}/>
                    <Route path="staff/add"element={<StaffForm />}/>
                    <Route path="staff/edit/:id"element={<StaffForm />}/>

                    <Route path="issues"element={<Issues />}/>
                    <Route path="issues/add"element={<IssuesForm />}/>
                    <Route path="issues/edit/:id"element={<IssuesForm />}/>

                    <Route path="camps"element={<Camps />}/>
                    <Route path="camps/add"element={<CampsForm />}/>
                    <Route path="camps/edit/:id"element={<CampsForm />}/>

                </Route>

            </Routes>

        </BrowserRouter>

    );

}

export default App;