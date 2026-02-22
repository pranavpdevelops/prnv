import React from "react";
import "../styles/contact.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object({
  name: yup
  .string()
  .required("Name is required"),

  email: yup
    .string()
    .email("Invalid email")
    .matches(/^\S+@\S+\.\S+$/, "Invalid email format")
    .required("Email is required"),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

    age : yup
    .string()
    .required("Enter your age"),

    weight : yup
    .string()
    .required("Enter your weight"),


});

const Contact = () =>{

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  
  const onSubmit = (data) => {
    alert("Registration Successful!\n" + JSON.stringify(data, null, 2));
    reset();
  };

    
    return(
        <div className="contact">
           <form onSubmit={handleSubmit(onSubmit)} className="form">
     
        <h2>
          Register Now
        </h2>

        
        <input {...register("name")} placeholder="Enter your name" />
        <p style={{ color: "red" }}>{errors.name?.message}</p>

         <input {...register("age")} placeholder="Enter your age" />
        <p style={{ color: "red" }}>{errors.age?.message}</p>

         <input {...register("weight")} placeholder="Enter your weight" />
        <p style={{ color: "red" }}>{errors.weight?.message}</p>



       
        <input {...register("email")} placeholder="Enter your email" />
        <p style={{ color: "red" }}>{errors.email?.message}</p>

        <input
          {...register("password")}
          type="password"
          placeholder="Enter password"
        />
        <p>{errors.password?.message}</p>

        <button type="submit" className="btnmain">
          Submit
        </button>
      
    </form>
        </div>
    )
}
export default Contact;