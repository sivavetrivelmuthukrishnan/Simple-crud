import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import "./App.css"

const Form = () => {
    const [customers,setCustomers] = useState([])
    const [formData,setFormData] = useState({
        name:"",
        email:"",
        location:"",
        number:""
    })
    
    const [editId,setEditId] = useState(null)

    const fetchCustomer = async ()=>{
        const res = await fetch("http://localhost:5000/customers")
        const data = await res.json();
        setCustomers(data);
    }
  
    useEffect(()=>{
        fetchCustomer();
    },[]);

    const deletData = async (id)=>{
        if(window.confirm("Are You sure to delete ?")){
            await fetch(`http://localhost:5000/cusdelete/${id}`,{method:"DELETE"});
            fetchCustomer();
        }
    } 

    const handleChange = (e)=>{
        setFormData(
            {
                ...formData,
                [e.target.name]:e.target.value
            }
        )
    }
    const handleSubmit = async (e)=>{
        e.preventDefault();

        if(editId){
            await fetch(`http://localhost:5000/update/${editId}`,{
                method:"PUT",
                headers:{"Content-type":"application/json"},
                body:JSON.stringify(formData)
            })
            setEditId(null)
        }
        else{
            await fetch(`http://localhost:5000/customers`,{
                method:"POST",
                 headers:{"Content-type":"application/json"},
                body:JSON.stringify(formData)

            })
        }
        
        setFormData({
        name:"",
        email:"",
        location:"",
        number:""
        })
       
        
      fetchCustomer()  

    }
    const handleEdit = (customer)=>{
        setFormData({
             name: customer.name,
             email: customer.email,
             location: customer.location,
             number: customer.number
        })

        setEditId(customer._id);

    }

  return (
    <div style={{backgroundColor:"#D0BDF4"}}>
     
     <h1>Enter the Details</h1>
     <div >
        <form onSubmit={handleSubmit} style={{backgroundColor:"white"}}>
         <div>
               <label>Enter Your Name:</label>
               <br/>
               <input type='text'
               name='name'
               value={formData.name}
               onChange={handleChange} /> 
         </div>
           <div>
               <label>Enter Your Email:</label>
               <br/>
               <input type='email'
               name='email'
               value={formData.email}
                onChange={handleChange}
               
               /> 
         </div>
           <div>
               <label>Enter Your Address:</label>
               <br/>
               <input type='text'
               name='location'
               value={formData.location}
                onChange={handleChange}
               
               /> 
         </div>
           <div>
               <label>Enter Your Phone:</label>
               <br/>
               <input type='number'
               name='number'
               value={formData.number}
                onChange={handleChange}
               /> 
         </div>
         <div>
            <button type='submit'>{editId ?"update":"Add"}</button>
         </div>

        </form>
     </div>

     <div>
        <h2>Details</h2>
        <table border={1} style={{backgroundColor:"white"}}>
            <thead style={{backgroundColor:"#8458B3", padding:"20px"}}>
            <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Address</th>
                <th>Number</th>
                <th>Action</th>
            </tr>
            </thead>
            <tbody>
                {
                    customers.map((customer)=>(
                        <tr key={customer._id}>
                            <td>{customer.name}</td>
                            <td>{customer.email}</td>
                            <td>{customer.location}</td>
                            <td>{customer.number}</td>
                            <td>
                                <button onClick={()=>handleEdit(customer)} style={{backgroundColor:"#00ff80" ,borderRadius:"5px",cursor:"pointer",color:"white"}}>Edit</button>
                                <button onClick={()=>deletData(customer._id)} style={{backgroundColor:"#ff0040",borderRadius:"5px",cursor:"pointer" ,color:"white"}}>Delete</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
     </div>

    </div>
  )
}

export default Form