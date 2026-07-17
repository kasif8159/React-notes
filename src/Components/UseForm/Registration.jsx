import React, { useState } from 'react'
import { useForm } from 'react-hook-form'

function Registration() {
    const [id, setId] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [country, setCountry] = useState("india");
    const [address, setAddress] = useState("");
    const [gender, setGender] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data,"data");
        fetch("http://localhost:8080/register", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(data)
        }).then((res)=>{
            console.log(res);
        }).catch((err)=>{
            console.log(err);
        })
        setName("")
    }

    return (
        <div>
            <div className='offset-lg-3 col-lg-6'>
                <form className='container' onSubmit={handleSubmit(onSubmit)}>
                    <div className='card'>
                        <div className="card-header">
                            <h1>User Registration</h1>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>User Name <span className='errmsg'>*</span></label>
                                        <input {...register("userName", { required: true })} value={id} onChange={(e) => setId(e.target.value)} className='form-control' />
                                        {errors.userName && <p style={{ color: "red" }}>User Name is required</p>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>Password<span className='errmsg'>*</span></label>
                                        <input  {...register("password", { required: true })} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className='form-control' />
                                        {errors.password && <p style={{ color: "red" }}>Password is required</p>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>Full Name <span className='errmsg'>*</span></label>
                                        <input {...register("fullName", { required: true })} type="text" value={name} onChange={(e) => setName(e.target.value)} className='form-control' />
                                        {errors.fullName && <p style={{ color: "red" }}>Full Name is required</p>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>Email<span className='errmsg'>*</span></label>
                                        <input {...register("email", { required: true, pattern: /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/i })} type="text" value={email} onChange={(e) => setEmail(e.target.value)} className='form-control' />
                                        {errors.email?.type==="required" && <p style={{ color: "red" }}>email is required</p> }
                                        {errors.email?.type==="pattern" && <p style={{ color: "red" }}>enter valid email</p> }
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>Phone No <span className='errmsg'>*</span></label>
                                        <input {...register("phoneNo", { required: true })} type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className='form-control' />
                                        {errors.phoneNo && <p style={{ color: "red" }}>phoneNo is required</p>}
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label>Country<span className='errmsg'>*</span></label>
                                        <select value={country} onChange={(e) => setCountry(e.target.value)} className='form-control'>
                                            <option value="india">India</option>
                                            <option value="usa">Usa</option>
                                            <option value="saudi">Saudi</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="form-group">
                                        <label>Address</label>
                                        <textarea type="text" value={address} onChange={(e) => setAddress(e.target.value)} className='form-control' />
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <div className="form-group">
                                        <label>Gender</label>
                                        <br />
                                        <input type="radio" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} name='gender' value='male' className='app-check' />
                                        <label>Male</label>
                                        <input type="radio" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} name='gender' value='female' className='app-check' />
                                        <label>Female</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card-footer">
                            <button type='submit' className='btn btn-primary'>Register</button>
                            <a href="/login" className='btn btn-danger ms-1'>Back</a>
                        </div>

                    </div>

                </form>

            </div>


        </div>
    )
}

export default Registration