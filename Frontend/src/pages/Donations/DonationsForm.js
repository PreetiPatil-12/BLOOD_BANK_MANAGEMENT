import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function DonationsForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [donors, setDonors] = useState([]);

    const [formData, setFormData] = useState({

        donor_id: "",

        donation_date: "",

        quantity_ml: "",

        blood_group: "",

        collection_center: "",

        status: "Collected"

    });

    useEffect(() => {

        loadDonors();

        if (isEdit) {

            loadDonation();

        }

    }, []);

    async function loadDonors() {

        try {

            const response = await api.get("/donors");

            setDonors(response.data);

        }

        catch {

            toast.error("Unable to load donors");

        }

    }

    async function loadDonation() {

        try {

            const response = await api.get(`/donations/${id}`);

            setFormData(response.data);

        }

        catch {

            toast.error("Unable to load donation");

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

                await api.put(`/donations/${id}`, formData);

                toast.success("Donation Updated Successfully");

            }

            else {

                await api.post("/donations", formData);

                toast.success("Donation Added Successfully");

            }

            navigate("/donations");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer
            title={isEdit ? "Edit Donation" : "Add Donation"}
        >

            <form onSubmit={handleSubmit}>

                <Select

                    label="Donor"

                    name="donor_id"

                    value={formData.donor_id}

                    onChange={handleChange}

                    required

                    options={

                        donors.map((donor) => ({

                            label: donor.donor_name,

                            value: donor.donor_id

                        }))

                    }

                />

                <Input

                    label="Donation Date"

                    type="date"

                    name="donation_date"

                    value={formData.donation_date}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Quantity (ml)"

                    type="number"

                    name="quantity_ml"

                    value={formData.quantity_ml}

                    onChange={handleChange}

                    required

                />

                <Select

                    label="Blood Group"

                    name="blood_group"

                    value={formData.blood_group}

                    onChange={handleChange}

                    required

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

                    label="Collection Center"

                    name="collection_center"

                    value={formData.collection_center}

                    onChange={handleChange}

                />

                <Select

                    label="Status"

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    options={[

                        {
                            label: "Collected",
                            value: "Collected"
                        },

                        {
                            label: "Tested",
                            value: "Tested"
                        },

                        {
                            label: "Rejected",
                            value: "Rejected"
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

                        onClick={() => navigate("/donations")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default DonationsForm;