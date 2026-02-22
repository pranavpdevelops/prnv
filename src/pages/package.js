import React from "react";
import"../styles/package.css";
import { useNavigate } from "react-router-dom";

  const Packages = () =>{
     
     const navigate3 = useNavigate()

    return(
        <div className="packages">
            <div className="pack-1">
              <h2>Standard</h2>
              <ul>
                <li>⚡Price:$2000</li>
                <li>⚡Duration:2months</li>
              </ul>
               <h3>Includes</h3>
               <ul>
                <li>✅Access to gym equipments</li>
                <li>✅cardio zone</li>
                <li>✅locker facility</li>
                
               </ul>
               <button onClick={()=>navigate3("/gpay")}  className="gpybtn">Pay Now</button>
            </div>
            <div className="pack-2">
              <h2>Premium</h2>
              <ul>
                <li>⚡Price:$3500</li>
                <li>⚡Duration:4months</li>
              </ul>
               <h3>Includes</h3>
               <ul>
                <li>✅Personal training(2 S/W)</li>
                <li>✅everything in Standard</li>
                <li>✅Diet plan</li>
               </ul>
               <button onClick={()=>navigate3("/gpay")}  className="gpybtn">Pay Now</button>
            </div>
            <div className="pack-3">
               <h2>Elite</h2>
              <ul>
                <li>⚡Price:$5500</li>
                <li>⚡Duration:6months</li>
              </ul>
               <h3>Includes</h3>
               <ul>
                <li>✅ulimited personal training</li>
                <li>✅everything in premium </li>
                <li>✅Provide pre-workout per/day</li>
               </ul>
               <button onClick={()=>navigate3("/gpay")} className="gpybtn">Pay Now</button>
            </div>
        </div>
    )
  }
  export default Packages;