import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { staffColumns } from "../../config/tableColumns";

function Staff() {

    const navigate = useNavigate();

    const [staff, setStaff] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchStaff();

    }, []);

    async function fetchStaff() {

        try {

            const response = await api.get("/staff");

            setStaff(response.data);

        }

        catch {

            toast.error("Unable to load staff");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/staff/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/staff/${deleteId}`);

            toast.success("Staff Deleted");

            fetchStaff();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = staff.filter(item =>

        item.staff_name.toLowerCase().includes(search.toLowerCase()) ||

        item.designation?.toLowerCase().includes(search.toLowerCase()) ||

        item.phone?.includes(search)

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Staff

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Staff"

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <Button

                    text="Add Staff"

                    className="btn-success"

                    onClick={()=>navigate("/staff/add")}

                />

            </div>

            <DataTable

                columns={staffColumns}

                data={filtered}

                idField="staff_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Staff"

                message="Delete this staff member?"

                onConfirm={confirmDelete}

                onCancel={()=>setShowModal(false)}

            />

        </>

    );

}

export default Staff;