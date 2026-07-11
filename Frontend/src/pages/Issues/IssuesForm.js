import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function IssuesForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [requests, setRequests] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({

        request_id: "",

        inventory_id: "",

        issue_date: "",

        quantity_ml: "",

        issued_by: ""

    });

    useEffect(() => {

        loadRequests();
        loadInventory();
        loadUsers();

        if (isEdit) {

            loadIssue();

        }

    }, []);

    async function loadRequests() {

        const response = await api.get("/requests");

        setRequests(response.data);

    }

    async function loadInventory() {

        const response = await api.get("/inventory");

        setInventory(response.data);

    }

    async function loadUsers() {

        const response = await api.get("/users");

        setUsers(response.data);

    }

    async function loadIssue() {

        const response = await api.get(`/issues/${id}`);

        setFormData(response.data);

    }

    function handleChange(e) {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            if (isEdit) {

                await api.put(`/issues/${id}`, formData);

                toast.success("Issue Updated");

            }

            else {

                await api.post("/issues", formData);

                toast.success("Blood Issued Successfully");

            }

            navigate("/issues");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Blood Issue" : "Issue Blood"}>

            <form onSubmit={handleSubmit}>

                <Select

                    label="Blood Request"

                    name="request_id"

                    value={formData.request_id}

                    onChange={handleChange}

                    options={

                        requests.map(item => ({

                            label: `Request #${item.request_id}`,

                            value: item.request_id

                        }))

                    }

                />

                <Select

                    label="Inventory"

                    name="inventory_id"

                    value={formData.inventory_id}

                    onChange={handleChange}

                    options={

                        inventory.map(item => ({

                            label: `Inventory #${item.inventory_id}`,

                            value: item.inventory_id

                        }))

                    }

                />

                <Input

                    label="Issue Date"

                    type="date"

                    name="issue_date"

                    value={formData.issue_date}

                    onChange={handleChange}

                />

                <Input

                    label="Quantity (ml)"

                    type="number"

                    name="quantity_ml"

                    value={formData.quantity_ml}

                    onChange={handleChange}

                />

                <Select

                    label="Issued By"

                    name="issued_by"

                    value={formData.issued_by}

                    onChange={handleChange}

                    options={

                        users.map(user => ({

                            label: user.username,

                            value: user.user_id

                        }))

                    }

                />

                <div className="form-buttons">

                    <Button

                        text={isEdit ? "Update" : "Issue"}

                        type="submit"

                        className="btn-success"

                    />

                    <Button

                        text="Cancel"

                        className="btn-secondary"

                        onClick={() => navigate("/issues")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default IssuesForm;