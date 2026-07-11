import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function StaffForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({

        staff_name: "",

        designation: "",

        phone: "",

        email: "",

        user_id: ""

    });

    useEffect(() => {

        loadUsers();

        if (isEdit) {

            loadStaff();

        }

    }, []);

    async function loadUsers() {

        const response = await api.get("/users");

        setUsers(response.data);

    }

    async function loadStaff() {

        const response = await api.get(`/staff/${id}`);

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

                await api.put(`/staff/${id}`, formData);

                toast.success("Staff Updated");

            }

            else {

                await api.post("/staff", formData);

                toast.success("Staff Added");

            }

            navigate("/staff");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Staff" : "Add Staff"}>

            <form onSubmit={handleSubmit}>

                <Input

                    label="Staff Name"

                    name="staff_name"

                    value={formData.staff_name}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Designation"

                    name="designation"

                    value={formData.designation}

                    onChange={handleChange}

                />

                <Input

                    label="Phone"

                    name="phone"

                    value={formData.phone}

                    onChange={handleChange}

                />

                <Input

                    label="Email"

                    type="email"

                    name="email"

                    value={formData.email}

                    onChange={handleChange}

                />

                <Select

                    label="User"

                    name="user_id"

                    value={formData.user_id}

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

                        text={isEdit ? "Update" : "Save"}

                        type="submit"

                        className="btn-success"

                    />

                    <Button

                        text="Cancel"

                        className="btn-secondary"

                        onClick={() => navigate("/staff")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default StaffForm;