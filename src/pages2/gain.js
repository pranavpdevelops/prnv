import React from "react";
import "../style2/gain.css";

const Gain = () => {

  return (

    <div className="gain">

        <div className="tb1">

        <h2>WORKOUT PLAN FOR WEIGHT GAIN</h2>

      <table className="table">
        
        <thead>
          <tr>
            <th>MONDAY</th>
            <th>TUESDAY</th>
            <th>WEDNESDAY</th>
            <th>THURSDAY</th>
            <th>FRIDAY</th>
            <th>SATURDAY</th>
            <th>SUNDAY</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>CHEST </td>
            <td>BACK </td>
            <td> BICEPS</td>
            <td>TRICEPS AND ABS</td>
            <td>Shoulders</td>
            <td>LEGS</td>
            <td>REST</td>
          </tr>
        </tbody>
      </table>
      </div>

      <div className="tb2">
        
        <h2>WORKOUT DIET PLAN FOR WEIGHT GAIN</h2>

      <table className="table">

        <thead>
            <tr>
                <th>MORNING(7am)</th>
                <th>BREAKFAST(8am-9am)</th>
                <th>LUNCH(12:30pm -1pm)</th>
                <th> SNACKS (4pm)</th>
                <th>DINNER (7pm - 8pm)</th>
                <th>bed time(9pm - 10pm)</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>10 soaked almonds+2 walnuts+banana+4 dates</td>
                <td>3 boiled eggs + 1glass milk +1 banana/seasonalfruits</td>
                <td>1bwol rice+100g chicken+salad</td>
                <td> 3 boiled egg + protien shake(optional)
                </td>
                <td>3 chapati + chicken/beef</td>
                <td>2 boiled egg + milk</td>
            </tr>
        </tbody>
      </table>
      </div>
      
        <a href="https://youtu.be/OqRvmJ2eyBA?si=mMYd0WABKjsdmVWb">

          <button className="btnloss">▶click for video</button>
          
        </a>
    </div>
  );
};

export default Gain;
