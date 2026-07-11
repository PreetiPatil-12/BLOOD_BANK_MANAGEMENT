import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import Loading from "../../components/Loading";
import DeleteModal from "../../components/DeleteModal";
import DataTable from "../../components/DataTable";

import { inventoryColumns } from "../../config/tableColumns";

function Inventory() {

    const navigate = useNavigate();

    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => {

        fetchInventory();

    }, []);

    async function fetchInventory() {

        try {

            const response = await api.get("/inventory");

            setInventory(response.data);

        }

        catch {

            toast.error("Unable to load inventory");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/inventory/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/inventory/${deleteId}`);

            toast.success("Inventory Deleted");

            fetchInventory();

        }

        catch {

            toast.error("Delete Failed");

        }

        setShowModal(false);

    }

    const filtered = inventory.filter(item =>

        item.blood_group.toLowerCase().includes(search.toLowerCase()) ||

        item.storage_location?.toLowerCase().includes(search.toLowerCase()) ||

        item.status.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">
                Blood Inventory
            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search Inventory"

                    onChange={(e)=>setSearch(e.target.value)}

                />

                <Button

                    text="Add Inventory"

                    className="btn-success"

                    onClick={()=>navigate("/inventory/add")}

                />

            </div>

            <DataTable

                columns={inventoryColumns}

                data={filtered}

                idField="inventory_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete Inventory"

                message="Delete this inventory record?"

                onConfirm={confirmDelete}

                onCancel={()=>setShowModal(false)}

            />

        </>

    );

}

export default Inventory;