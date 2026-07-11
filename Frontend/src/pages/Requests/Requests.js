import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { requestColumns } from "../../config/tableColumns";

function Requests() {

    const navigate = useNavigate();

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchRequests();

    }, []);

    async function fetchRequests() {

        try {

            const response = await api.get("/requests");

            setRequests(response.data);

        }

        catch {

            toast.error("Unable to load requests");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/requests/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/requests/${deleteId}`);

            toast.success("Request Deleted");

            fetchRequests();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = requests.filter(item =>

        item.blood_group.toLowerCase().includes(search.toLowerCase()) ||

        item.priority.toLowerCase().includes(search.toLowerCase()) ||

        item.status.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Blood Requests

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Request"

                    onChange={(e) => setSearch(e.target.value)}

                />

                <Button

                    text="Add Request"

                    className="btn-success"

                    onClick={() => navigate("/requests/add")}

                />

            </div>

            <DataTable

                columns={requestColumns}

                data={filtered}

                idField="request_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Request"

                message="Delete this blood request?"

                onConfirm={confirmDelete}

                onCancel={() => setShowModal(false)}

            />

        </>

    );

}

export default Requests;