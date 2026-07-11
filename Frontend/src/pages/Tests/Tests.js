import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import Loading from "../../components/Loading";
import DeleteModal from "../../components/DeleteModal";
import DataTable from "../../components/DataTable";

import { testColumns } from "../../config/tableColumns";

function Tests() {

    const navigate = useNavigate();

    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchTests();

    }, []);

    async function fetchTests() {

        try {

            const response = await api.get("/tests");

            setTests(response.data);

        }

        catch {

            toast.error("Failed to load blood tests");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/tests/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/tests/${deleteId}`);

            toast.success("Blood Test Deleted");

            fetchTests();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = tests.filter(test =>

        test.donation_id.toString().includes(search) ||

        test.overall_status.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Blood Tests

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Test"

                    onChange={(e) => setSearch(e.target.value)}

                />

                <Button

                    text="Add Test"

                    className="btn-success"

                    onClick={() => navigate("/tests/add")}

                />

            </div>

            <DataTable

                columns={testColumns}

                data={filtered}

                idField="test_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Blood Test"

                message="Are you sure?"

                onConfirm={confirmDelete}

                onCancel={() => setShowModal(false)}

            />

        </>

    );

}

export default Tests;