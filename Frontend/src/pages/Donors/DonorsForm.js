import {useEffect,useState} from "react";
import {useNavigate,useParams} from "react-router-dom";
import {toast} from "react-toastify";

import api from "../../api/axios";

import FormContainer from "../../components/FormContainer";
import Input from "../../components/Input";
import Select from "../../components/Select";
import Button from "../../components/Button";

function DonorsForm(){

const navigate=useNavigate();

const {id}=useParams();

const isEdit=Boolean(id);

const [formData,setFormData]=useState({

donor_name:"",
blood_group:"",
dob:"",
phone:"",
email:"",
address:"",
last_donation_date:"",
eligibility_status:"Eligible"

});

useEffect(()=>{

if(isEdit){

loadDonor();

}

},[]);

async function loadDonor(){

try{

const res=await api.get(`/donors/${id}`);

setFormData(res.data);

}

catch{

toast.error("Unable to fetch donor");

}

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

await api.put(`/donors/${id}`,formData);

toast.success("Donor Updated");

}

else{

await api.post("/donors",formData);

toast.success("Donor Added");

}

navigate("/donors");

}

catch{

toast.error("Operation Failed");

}

}

return(

<FormContainer
title={isEdit?"Edit Donor":"Add Donor"}>

<form onSubmit={handleSubmit}>

<Input

label="Donor Name"

name="donor_name"

value={formData.donor_name}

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

label="Date of Birth"

type="date"

name="dob"

value={formData.dob}

onChange={handleChange}

required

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

<Input

label="Last Donation"

type="date"

name="last_donation_date"

value={formData.last_donation_date}

onChange={handleChange}

/>

<Select

label="Eligibility"

name="eligibility_status"

value={formData.eligibility_status}

onChange={handleChange}

options={[

{
label:"Eligible",
value:"Eligible"
},

{
label:"Not Eligible",
value:"Not Eligible"
}

]}

/>

<div className="form-buttons">

<Button

text={isEdit?"Update":"Save"}

type="submit"

className="btn-success"

/>

<Button

text="Cancel"

className="btn-secondary"

onClick={()=>navigate("/donors")}

/>

</div>

</form>

</FormContainer>

);

}

export default DonorsForm;