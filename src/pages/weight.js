  import React from "react";   
  import "../styles/weight.css";
  import { useNavigate } from "react-router-dom";
  

  const Weight = () =>{

    const navigate2 = useNavigate();

    return(

        <div className="weight">

          <div className="loss1" >

        <p className="p1">These diet and workout are only for beginners </p> <br/>
        <button onClick={() =>navigate2("/loss")} className="btn0">WEIGHT LOSS</button>

        </div>

          <div className="gain1">

        <p className="p2">These diet and workout are only for beginners </p> <br/>
        <button onClick={() =>navigate2("/gain")}className="btn01">WEIGHT GAIN</button>
        
        </div>
        </div>
    )
  }
  export default Weight;