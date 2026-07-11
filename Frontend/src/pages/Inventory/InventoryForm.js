import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function InventoryForm() {

    const navigate = useNavigate();

    const { id } = useParams();

    const isEdit = Boolean(id);

    const [donations, setDonations] = useState([]);

    const [formData, setFormData] = useState({

        donation_id: "",

        blood_group: "",

        quantity_ml: "",

        storage_location: "",

        expiry_date: "",

        status: "Available"

    });

    useEffect(()=>{

        loadDonations();

        if(isEdit){

            loadInventory();

        }

    },[]);

    async function loadDonations(){

        const response = await api.get("/donations");

        setDonations(response.data);

    }

    async function loadInventory(){

        const response = await api.get(`/inventory/${id}`);

        setFormData(response.data);

    }

    function handleChange(e){

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    }

    async function handleSubmit(e){

        e.preventDefault();

        try{

            if(isEdit){

                await api.put(`/inventory/${id}`,formData);

                toast.success("Inventory Updated");

            }

            else{

                await api.post("/inventory",formData);

                toast.success("Inventory Added");

            }

            navigate("/inventory");

        }

        catch{

            toast.error("Operation Failed");

        }

    }

    return(

        <FormContainer title={isEdit ? "Edit Inventory" : "Add Inventory"}>

            <form onSubmit={handleSubmit}>

                <Select

                    label="Donation"

                    name="donation_id"

                    value={formData.donation_id}

                    onChange={handleChange}

                    options={

                        donations.map(item=>({

                            label:`Donation #${item.donation_id}`,

                            value:item.donation_id

                        }))

                    }

                />

                <Select

                    label="Blood Group"

                    name="blood_group"

                    value={formData.blood_group}

                    onChange={handleChange}

                    options={[

                        {label:"A+",value:"A+"},
                        {label:"A-",value:"A-"},
                        {label:"B+",value:"B+"},
                        {label:"B-",value:"B-"},
                        {label:"AB+",value:"AB+"},
                        {label:"AB-",value:"AB-"},
                        {label:"O+",value:"O+"},
                        {label:"O-",value:"O-"}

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

                    label="Storage Location"

                    name="storage_location"

                    value={formData.storage_location}

                    onChange={handleChange}

                />

                <Input

                    label="Expiry Date"

                    type="date"

                    name="expiry_date"

                    value={formData.expiry_date}

                    onChange={handleChange}

                />

                <Select

                    label="Status"

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                    options={[

                        {label:"Available",value:"Available"},
                        {label:"Reserved",value:"Reserved"},
                        {label:"Expired",value:"Expired"}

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

                        onClick={()=>navigate("/inventory")}

                    />

                </div>

            </form>

        </FormContainer>

    );

}

export default InventoryForm;