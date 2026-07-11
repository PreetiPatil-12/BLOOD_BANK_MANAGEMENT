import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function RequestsForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [hospitals, setHospitals] = useState([]);

    const [formData, setFormData] = useState({

        hospital_id: "",

        blood_group: "",

        quantity_ml: "",

        request_date: "",

        priority: "Low",

        status: "Pending"

    });

    useEffect(() => {

        loadHospitals();

        if (isEdit) {

            loadRequest();

        }

    }, []);

    async function loadHospitals() {

        const response = await api.get("/hospitals");

        setHospitals(response.data);

    }

    async function loadRequest() {

        const response = await api.get(`/requests/${id}`);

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

                await api.put(`/requests/${id}`, formData);

                toast.success("Request Updated");

            }

            else {

                await api.post("/requests", formData);

                toast.success("Request Added");

            }

            navigate("/requests");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Request" : "Add Request"}>

            <form onSubmit={handleSubmit}>

                <Select

                    label="Hospital"

                    name="hospital_id"

                    value={formData.hospital_id}

                    onChange={handleChange}

                    options={

                        hospitals.map(item => ({

                            label: item.hospital_name,

                            value: item.hospital_id

                        }))

                    }

                />

                <Select

                    label="Blood Group"

                    name="blood_group"

                    value={formData.blood_group}

                    onChange={handleChange}

                    options={[

                        { label: "A+", value: "A+" },
                        { label: "A-", value: "A-" },
                        { label: "B+", value: "B+" },
                        { label: "B-", value: "B-" },
                        { label: "AB+", value: "AB+" },
                        { label: "AB-", value: "AB-" },
                        { label: "O+", value: "O+" },
                        { label: "O-", value: "O-" }

                    ]}

                />

                <Input

                    label="Quantity (ml)"

                    type="number"

                    name="quantity_ml"

                    value={formData.quantity_ml}

                    onChange={handleChange}

                />

                <Input

                    label="Request Date"

                    type="date"

                    name="request_date"

                    value={formData.request_date}

                    onChange={handleChange}

                />

                <Select

                    label="Priority"

                    name="priority"

                    value={formData.priority}

                    onChange={handleChange}

                    options={[

                        { label: "Low", value: "Low" },
                        { label: "Medium", value: "Medium" },
                        { label: "High", value: "High" },
                        { label: "Emergency", value: "Emergency" }

                    ]}

                />

                <Select

                    label="Status"

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    options={[

                        { label: "Pending", value: "Pending" },
                        { label: "Approved", value: "Approved" },
                        { label: "Rejected", value: "Rejected" },
                        { label: "Completed", value: "Completed" }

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
                        onClick={() => navigate("/requests")}
                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default RequestsForm;