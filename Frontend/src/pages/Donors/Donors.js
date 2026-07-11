import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
import {toast} from "react-toastify";

import api from "../../api/axios";

import Button from "../../components/Button";
import SearchBar from "../../components/SearchBar";
import Loading from "../../components/Loading";
import DeleteModal from "../../components/DeleteModal";
import DataTable from "../../components/DataTable";

import {donorColumns} from "../../config/tableColumns";

function Donors(){

const navigate=useNavigate();

const [donors,setDonors]=useState([]);

const [loading,setLoading]=useState(true);

const [search,setSearch]=useState("");

const [deleteId,setDeleteId]=useState(null);

const [showModal,setShowModal]=useState(false);

useEffect(()=>{

fetchDonors();

},[]);

async function fetchDonors(){

try{

const res=await api.get("/donors");

setDonors(res.data);

}

catch{

toast.error("Unable to load donors");

}

finally{

setLoading(false);

}

}

const filtered=donors.filter((item)=>

item.donor_name.toLowerCase().includes(search.toLowerCase()) ||

item.blood_group.toLowerCase().includes(search.toLowerCase()) ||

item.phone.includes(search)

);

function handleEdit(id){

navigate(`/donors/edit/${id}`);

}

function handleDelete(id){

setDeleteId(id);

setShowModal(true);

}

async function confirmDelete(){

try{

await api.delete(`/donors/${deleteId}`);

toast.success("Donor deleted");

fetchDonors();

}

catch{

toast.error("Delete failed");

}

setShowModal(false);

}

if(loading)
return <Loading/>;

return(

<>

<h1 className="page-title">
Donors
</h1>

<div className="top-bar">

<SearchBar

value={search}

placeholder="Search Donor"

onChange={(e)=>setSearch(e.target.value)}

/>

<Button

text="Add Donor"

className="btn-success"

onClick={()=>navigate("/donors/add")}

/>

</div>

<DataTable

columns={donorColumns}

data={filtered}

idField="donor_id"

onEdit={handleEdit}

onDelete={handleDelete}

/>

<DeleteModal

isOpen={showModal}

title="Delete Donor"

message="Do you really want to delete this donor?"

onConfirm={confirmDelete}

onCancel={()=>setShowModal(false)}

/>

</>

);

}

export default Donors;