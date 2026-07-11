import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import DataTable from "../../components/DataTable";
import DeleteModal from "../../components/DeleteModal";
import Loading from "../../components/Loading";

import { toast } from "react-toastify";

import { userColumns } from "../../config/tableColumns";

function Users() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [deleteId, setDeleteId] = useState(null);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        getUsers();

    }, []);

    async function getUsers() {

        try {

            const response = await api.get("/users");

            setUsers(response.data);

        }

        catch {

            toast.error("Failed to load users");

        }

        finally {

            setLoading(false);

        }

    }

    function handleEdit(id) {

        navigate(`/users/edit/${id}`);

    }

    function handleDelete(id) {

        setDeleteId(id);

        setShowModal(true);

    }

    async function confirmDelete() {

        try {

            await api.delete(`/users/${deleteId}`);

            toast.success("User deleted");

            getUsers();

        }

        catch {

            toast.error("Delete failed");

        }

        setShowModal(false);

    }

    const filteredUsers = users.filter(user =>

        user.username.toLowerCase().includes(search.toLowerCase())

    );

    if (loading)
        return <Loading />;

    return (

        <>

            <h1 className="page-title">

                Users

            </h1>

            <div className="top-bar">

                <SearchBar

                    value={search}

                    placeholder="Search User..."

                    onChange={(e) => setSearch(e.target.value)}

                />

                <Button

                    text="Add User"

                    className="btn-success"

                    onClick={() => navigate("/users/add")}

                />

            </div>

            <DataTable

                columns={userColumns}

                data={filteredUsers}

                idField="user_id"

                onEdit={handleEdit}

                onDelete={handleDelete}

            />

            <DeleteModal

                isOpen={showModal}

                title="Delete User"

                message="Are you sure?"

                onConfirm={confirmDelete}

                onCancel={() => setShowModal(false)}

            />

        </>

    );

}

export default Users;