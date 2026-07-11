import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Button from "../../components/Button";

function HospitalsForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({

        hospital_name: "",

        contact_person: "",

        phone: "",

        email: "",

        address: ""

    });

    useEffect(() => {

        if (isEdit) {

            loadHospital();

        }

    }, []);

    async function loadHospital() {

        try {

            const response = await api.get(`/hospitals/${id}`);

            setFormData(response.data);

        }

        catch {

            toast.error("Unable to load hospital");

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

                await api.put(`/hospitals/${id}`, formData);

                toast.success("Hospital Updated");

            }

            else {

                await api.post("/hospitals", formData);

                toast.success("Hospital Added");

            }

            navigate("/hospitals");

        }

        catch {

            toast.error("Operation Failed");

        }

    }

    return (

        <FormContainer title={isEdit ? "Edit Hospital" : "Add Hospital"}>

            <form onSubmit={handleSubmit}>

                <Input

                    label="Hospital Name"

                    name="hospital_name"

                    value={formData.hospital_name}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Contact Person"

                    name="contact_person"

                    value={formData.contact_person}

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

                <Input

                    label="Address"

                    name="address"

                    value={formData.address}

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

                        onClick={() => navigate("/hospitals")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default HospitalsForm;