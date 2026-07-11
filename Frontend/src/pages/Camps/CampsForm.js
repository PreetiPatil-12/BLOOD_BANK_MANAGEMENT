import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Button from "../../components/Button";

function CampsForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({

        camp_name: "",

        location: "",

        camp_date: "",

        organizer: "",

        expected_donors: ""

    });

    useEffect(() => {

        if (isEdit) {

            loadCamp();

        }

    }, []);

    async function loadCamp() {

        try {

            const response = await api.get(`/camps/${id}`);

            setFormData(response.data);

        }

        catch {

            toast.error("Unable to load camp");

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

                await api.put(`/camps/${id}`, formData);

                toast.success("Camp Updated");

            }

            else {

                await api.post("/camps", formData);

                toast.success("Camp Added");

            }

            navigate("/camps");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Camp" : "Add Camp"}>

            <form onSubmit={handleSubmit}>

                <Input
                    label="Camp Name"
                    name="camp_name"
                    value={formData.camp_name}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Camp Date"
                    type="date"
                    name="camp_date"
                    value={formData.camp_date}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Organizer"
                    name="organizer"
                    value={formData.organizer}
                    onChange={handleChange}
                />

                <Input
                    label="Expected Donors"
                    type="number"
                    name="expected_donors"
                    value={formData.expected_donors}
                    onChange={handleChange}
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
                        onClick={() => navigate("/camps")}
                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default CampsForm;