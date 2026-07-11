import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { campColumns } from "../../config/tableColumns";

function Camps() {

    const navigate = useNavigate();

    const [camps, setCamps] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchCamps();

    }, []);

    async function fetchCamps() {

        try {

            const response = await api.get("/camps");

            setCamps(response.data);

        }

        catch {

            toast.error("Unable to load camps");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/camps/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/camps/${deleteId}`);

            toast.success("Camp Deleted");

            fetchCamps();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = camps.filter(item =>

        item.camp_name.toLowerCase().includes(search.toLowerCase()) ||

        item.location.toLowerCase().includes(search.toLowerCase()) ||

        item.organizer.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Blood Donation Camps

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Camp"

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <Button

                    text="Add Camp"

                    className="btn-success"

                    onClick={()=>navigate("/camps/add")}

                />

            </div>

            <DataTable

                columns={campColumns}

                data={filtered}

                idField="camp_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Camp"

                message="Delete this blood donation camp?"

                onConfirm={confirmDelete}

                onCancel={()=>setShowModal(false)}

            />

        </>

    );

}

export default Camps;