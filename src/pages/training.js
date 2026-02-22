import React from "react";
import{ useNavigate }from"react-router-dom";
import"../styles/training.css";
import fimage from "../images/vecteezy_neon-red-abstract-person-icon-on-black-background-user-icon_73147816.mp4";
import mimage from"../images/vecteezy_blue-neon-silhouette-of-a-person-icon-image-photo_73147702.mp4";
import trainvideo from"../images/6326733-hd_1920_1080_25fps.mp4";

const Training = () =>{

    const navigate1 = useNavigate();

    
    return(
        <div className="training">

          <video className="trainvideo" loop autoPlay muted playsInline>
            <source src={trainvideo}></source>
          </video>

          <h3>SELECT YOUR GENDER</h3>

          <div  className="btn1">

            <video className="female" autoPlay loop muted playsInline>    
            <source src={fimage}></source>
           </video>

          <button onClick={() =>navigate1("/weight")} className="btn11">FEMALE</button>

          </div>

          <div  className="btn2">

           <video  className="male"autoPlay loop muted playsInline>
            <source src={mimage}></source>
           </video>

          <button onClick={() =>navigate1("/weight")} className="btn22">MALE</button>
          
          </div>
        </div>
    )
}
export default Training;