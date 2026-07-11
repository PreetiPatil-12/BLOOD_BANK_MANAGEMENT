import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function UsersForm() {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({

        username: "",
        password: "",
        email: "",
        role: "",
        status: "Active"

    });

    useEffect(() => {

        if (isEdit) {

            getUser();

        }

    }, []);

    async function getUser() {

        try {

            const response = await api.get(`/users/${id}`);

            setFormData(response.data);

        }

        catch {

            toast.error("Failed to load user");

        }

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

                await api.put(`/users/${id}`, formData);

                toast.success("User Updated Successfully");

            }

            else {

                await api.post("/users", formData);

                toast.success("User Added Successfully");

            }

            navigate("/users");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer
            title={isEdit ? "Edit User" : "Add User"}
        >

            <form onSubmit={handleSubmit}>

                <Input

                    label="Username"

                    name="username"

                    value={formData.username}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Password"

                    type="password"

                    name="password"

                    value={formData.password}

                    onChange={handleChange}

                    required={!isEdit}

                />

                <Input

                    label="Email"

                    type="email"

                    name="email"

                    value={formData.email}

                    onChange={handleChange}

                    required

                />

                <Select

                    label="Role"

                    name="role"

                    value={formData.role}

                    onChange={handleChange}

                    options={[

                        {
                            label: "Admin",
                            value: "Admin"
                        },

                        {
                            label: "Staff",
                            value: "Staff"
                        },

                        {
                            label: "Hospital",
                            value: "Hospital"
                        }

                    ]}

                    required

                />

                <Select

                    label="Status"

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    options={[

                        {
                            label: "Active",
                            value: "Active"
                        },

                        {
                            label: "Inactive",
                            value: "Inactive"
                        }

                    ]}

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

                        onClick={() => navigate("/users")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default UsersForm;