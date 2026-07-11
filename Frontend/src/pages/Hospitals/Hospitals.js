import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import Loading from "../../components/Loading";
import DeleteModal from "../../components/DeleteModal";
import DataTable from "../../components/DataTable";

import { hospitalColumns } from "../../config/tableColumns";

function Hospitals() {

    const navigate = useNavigate();

    const [hospitals, setHospitals] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchHospitals();

    }, []);

    async function fetchHospitals() {

        try {

            const response = await api.get("/hospitals");

            setHospitals(response.data);

        }

        catch {

            toast.error("Unable to load hospitals");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/hospitals/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/hospitals/${deleteId}`);

            toast.success("Hospital Deleted");

            fetchHospitals();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = hospitals.filter(item =>

        item.hospital_name.toLowerCase().includes(search.toLowerCase()) ||

        item.contact_person?.toLowerCase().includes(search.toLowerCase()) ||

        item.phone?.includes(search)

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Hospitals

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Hospital"

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <Button

                    text="Add Hospital"

                    className="btn-success"

                    onClick={()=>navigate("/hospitals/add")}

                />

            </div>

            <DataTable

                columns={hospitalColumns}

                data={filtered}

                idField="hospital_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Hospital"

                message="Delete this hospital?"

                onConfirm={confirmDelete}

                onCancel={()=>setShowModal(false)}

            />

        </>

    );

}

export default Hospitals;