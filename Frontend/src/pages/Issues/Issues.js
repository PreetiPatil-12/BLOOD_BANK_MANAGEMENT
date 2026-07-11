import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { issueColumns } from "../../config/tableColumns";

function Issues() {

    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchIssues();

    }, []);

    async function fetchIssues() {

        try {

            const response = await api.get("/issues");

            setIssues(response.data);

        }

        catch {

            toast.error("Unable to load issues");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/issues/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/issues/${deleteId}`);

            toast.success("Issue Deleted");

            fetchIssues();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = issues.filter(item =>

        item.request_id.toString().includes(search) ||

        item.inventory_id.toString().includes(search) ||

        item.quantity_ml.toString().includes(search)

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Blood Issues

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Blood Issue"

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <Button

                    text="Issue Blood"

                    className="btn-success"

                    onClick={()=>navigate("/issues/add")}

                />

            </div>

            <DataTable

                columns={issueColumns}

                data={filtered}

                idField="issue_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Issue"

                message="Delete this issue record?"

                onConfirm={confirmDelete}

                onCancel={()=>setShowModal(false)}

            />

        </>

    );

}

export default Issues;