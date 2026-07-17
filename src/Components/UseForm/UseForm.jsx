import React from 'react'
import { useForm } from 'react-hook-form';

function UseForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

   
    return (
        <div>
            <h1>Learning UseForm</h1>
            <form onSubmit={handleSubmit((data) => console.log(data))}>
                <input {...register('firstName')} placeholder='First Name' />
                <br />
                <input {...register('lastName', { required: true })} placeholder='Last Name' />
                {errors.lastName && <p>Last name is required.</p>}
                <br />
                <input {...register('age', { pattern: /\d+/ })} placeholder='Age'/>
                {errors.age && <p>Please enter number for age.</p>}
                <br />
                <input type="submit" />
            </form>
        </div>
    )
}

export default UseForm