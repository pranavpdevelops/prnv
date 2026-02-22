import React from "react";
import "../style2/gain.css";

const Loss = () => {

  return (

    <div className="gain">

      <div className="tb1">

        <h2>WORKOUT PLAN FOR WEIGHT LOSS</h2>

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
              <td>Legs + Walk 10,000 steps</td>
              <td>Chest & Shoulders + Walk 10,000 steps</td>
              <td>Back & Arms + Walk 10,000 steps</td>
              <td>Legs + Walk 10,000 steps</td>
              <td>Full Body HIIT + Walk 10,000 steps</td>
              <td>Outdoor Activity (Bike, Hike, Swim)</td>
              <td>Active Recovery( maybe even stretch ,yoga foam roll)</td>
            </tr>
          </tbody>
        </table>

      </div>
      <div className="tb2">

        <h2>WORKOUT DIET PLAN FOR WEIGHT LOSS</h2>

        <table className="table">

          <thead>
            <tr>
              <th>BREAKFAST</th>
              <th>10 AM SNACKS</th>
              <th>LUNCH</th>
              <th>AFTERNOON SNACKS</th>
              <th>DINNER</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1 glass low fat milk + 2 boiled eggs</td>
              <td>2 banana + veg salad</td>
              <td> soup + 2 chapati + water</td>
              <td> almonds +seasonal fruits + green tea
              </td>
              <td>dal + 1 chapati + milk</td>
            </tr>
          </tbody>
        </table>
      </div>

      <a href="https://youtu.be/LCyECbA3pUw?si=6aCklssYTrvPFP2s">
        <button className="btnloss">▶click for video</button>

      </a>

    </div>
  );
};

export default Loss;
