import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { donationColumns } from "../../config/tableColumns";

function Donations() {

    const navigate = useNavigate();

    const [donations, setDonations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [deleteId, setDeleteId] = useState(null);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        fetchDonations();

    }, []);

    async function fetchDonations() {

        try {

            const response = await api.get("/donations");

            setDonations(response.data);

        }

        catch {

            toast.error("Failed to load donations");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/donations/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/donations/${deleteId}`);

            toast.success("Donation deleted successfully");

            fetchDonations();

        }

        catch {

            toast.error("Delete failed");

        }

        setShowModal(false);

    }

    const filteredDonations = donations.filter((donation) =>

        donation.donor_name?.toLowerCase().includes(search.toLowerCase()) ||

        donation.blood_group?.toLowerCase().includes(search.toLowerCase()) ||

        donation.collection_center?.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Blood Donations

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Donation"

                    onChange={(e) => setSearch(e.target.value)}

                />

                <Button

                    text="Add Donation"

                    className="btn-success"

                    onClick={() => navigate("/donations/add")}

                />

            </div>

            <DataTable

                columns={donationColumns}

                data={filteredDonations}

                idField="donation_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Donation"

                message="Are you sure you want to delete this donation?"

                onConfirm={confirmDelete}

                onCancel={() => setShowModal(false)}

            />

        </>

    );

}

export default Donations;