import React from "react";
import "../style2/gpay.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

const Gpay = () => {


  const schema = Yup.object({
    name: Yup.string().required("Name is required"),

    mobile: Yup.string()
      .required("Mobile number is required")
      .min(10,"Phone number must be exactly 10 digits"),

  });

  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });


  const onSubmit = (data) => {
    alert("submitted successfully!");
    reset();
  };

  return (
    <div className="gpay">
      <div className="formgpy">

        <form onSubmit={handleSubmit(onSubmit)}>

          <h2 className="confirm">Confirm Your Payment</h2>

          <input 
            type="text" 
            placeholder="Enter your name"
            {...register("name")}
          />
          <p className="err">{errors.name?.message}</p>

          <input 
            type="number" 
            placeholder="Enter mobile number"
            {...register("mobile")}
          />
          <p className="err">{errors.mobile?.message}</p>

              <label>Payment Option</label>
      <select>

        <option value="">Select Payment Option</option>

        <option value="upi">UPI</option>

        <option value="card">Credit/Debit Card</option>

        <option value="netbanking">Net Banking</option>
       
      </select>

          <p className="err1">{errors.pp?.message}</p>

          <button className="gpybtn1">Submit</button>

        </form>

      </div>
    </div>
  );
};

export default Gpay;
