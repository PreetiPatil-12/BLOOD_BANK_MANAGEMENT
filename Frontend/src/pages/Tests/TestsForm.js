import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Select from "../../components/Select";
import Input from "../../components/Input";
import Button from "../../components/Button";

function TestsForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [donations, setDonations] = useState([]);

    const [formData, setFormData] = useState({

        donation_id: "",

        test_date: "",

        hiv_result: "Negative",

        hepatitis_result: "Negative",

        malaria_result: "Negative",

        overall_status: "Passed"

    });

    useEffect(() => {

        loadDonations();

        if (isEdit) {

            loadTest();

        }

    }, []);

    async function loadDonations() {

        const response = await api.get("/donations");

        setDonations(response.data);

    }

    async function loadTest() {

        const response = await api.get(`/tests/${id}`);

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

                await api.put(`/tests/${id}`, formData);

                toast.success("Blood Test Updated");

            }

            else {

                await api.post("/tests", formData);

                toast.success("Blood Test Added");

            }

            navigate("/tests");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Blood Test" : "Add Blood Test"}>

            <form onSubmit={handleSubmit}>

                <Select

                    label="Donation"

                    name="donation_id"

                    value={formData.donation_id}

                    onChange={handleChange}

                    options={

                        donations.map(item => ({

                            label: `Donation #${item.donation_id}`,

                            value: item.donation_id

                        }))

                    }

                />

                <Input

                    label="Test Date"

                    type="date"

                    name="test_date"

                    value={formData.test_date}

                    onChange={handleChange}

                />

                <Select

                    label="HIV Result"

                    name="hiv_result"

                    value={formData.hiv_result}

                    onChange={handleChange}

                    options={[

                        { label: "Positive", value: "Positive" },

                        { label: "Negative", value: "Negative" }

                    ]}

                />

                <Select

                    label="Hepatitis Result"

                    name="hepatitis_result"

                    value={formData.hepatitis_result}

                    onChange={handleChange}

                    options={[

                        { label: "Positive", value: "Positive" },

                        { label: "Negative", value: "Negative" }

                    ]}

                />

                <Select

                    label="Malaria Result"

                    name="malaria_result"

                    value={formData.malaria_result}

                    onChange={handleChange}

                    options={[

                        { label: "Positive", value: "Positive" },

                        { label: "Negative", value: "Negative" }

                    ]}

                />

                <Select

                    label="Overall Status"

                    name="overall_status"

                    value={formData.overall_status}

                    onChange={handleChange}

                    options={[

                        { label: "Passed", value: "Passed" },

                        { label: "Failed", value: "Failed" }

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

                        onClick={() => navigate("/tests")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default TestsForm;