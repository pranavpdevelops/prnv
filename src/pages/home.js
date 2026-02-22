import React from "react";
import "../styles/home.css";
import { useNavigate } from "react-router-dom";
import gymVideo from "../images/135162-761273567_tiny.mp4";
import gymVideo2 from"../images/135160-761273559_tiny.mp4";
import gymVideo3 from"../images/27088-361827441_tiny.mp4";
import bgvideo from"../images/vecteezy_outline-laurel-wreath-with-crown-and-stars-on-black_73147771.mp4";


const Home = () =>{
    const navigate = useNavigate();

    return(
      
        <div className="homepage">

            <h2>The best fitness club in the town</h2>
            
            
                <h4>Perfect Fitness Gym is more than just a place to work out — it’s a space where real transformation happens. Here, every rep, every drop of sweat, and every moment of discipline shapes who you become. We believe that fitness is not just about building muscles;
                 it’s about building character, confidence, and mental toughness. When you walk through our doors, you step into an environment that challenges you, pushes you, and inspires you to rise above your limits.
                  Our gym is designed for people who want results — people who are ready to improve their lifestyle, change their mindset,
                  and invest in their health. Whether you're stepping into the gym for the first time or you're an experienced lifter looking to reach new heights, Perfect Fitness Gym gives you the support, guidance, and atmosphere you need to evolve.
                  We offer a complete blend of modern equipment, advanced training methods, and personalized coaching.
                  Our certified trainers don’t just show you how to exercise — they motivate you, guide you, and stand with you on your journey toward becoming stronger, healthier, and more disciplined. From weight training and cardio to yoga, flexibility, and transformation programs, we provide everything you need to shape the best version of yourself.
                  But fitness is more than physical effort. It’s about developing habits that improve your mindset and your lifestyle. At Perfect Fitness Gym, you learn to stay consistent, show up even when it's hard, and give your best even when you feel tired. Over time, these small choices build the discipline that defines champions. You begin to trust yourself more. You stand taller. You move with more confidence. You feel the change within — long before others see it outside.
                  We believe that everyone has untapped potential. Strength that hasn’t been discovered. Power that hasn’t been released. Confidence waiting to rise. When you train with us, you learn that you are capable of far more than you ever imagined. This gym becomes your zone — your space to grow, push harder, break barriers, and transform your life.
                  Perfect Fitness Gym isn’t just about lifting weights. It’s about lifting yourself.
                  Your journey starts here — with discipline, determination, and the belief that you can become unstoppable.</h4>

                 <button onClick={() =>navigate("/contact")} className="registerbtn">Register Now</button>
            
     
         <div className="div1" data-aos="fade-up">

                <video className="homepageVideo" autoPlay muted loop playsInline>
                         <source src={gymVideo} type="video/mp4" />
                </video>
   
              <h3 data-aos="fade-up"> SPECIALITY OF FITNESS CLUB</h3>

                  <p data-aos="zoom-in">Perfect Fitness Gym stands out as a complete fitness destination,
                   offering a wide range of specialized services to support your transformation journey.
                     Our strength and conditioning programs are designed to help you build muscle, increase stamina, 
                    and improve overall physical performance. With advanced cardio machines, weight-loss workouts, and guided HIIT sessions,
                     we ensure you burn calories effectively and stay motivated throughout your training. Our certified personal trainers 
                    provide one-on-one coaching, creating customized workout routines and nutrition plans tailored to your goals, whether
                    it’s fat loss, muscle gain, or overall fitness. We also focus on flexibility, mobility, and recovery with dedicated 
                    stretching areas, steam facilities, and post-workout relaxation zones. For those who enjoy community-driven fitness,
                    we offer group classes including yoga, Zumba, aerobics, and strength circuits to make workouts more engaging and 
                   enjoyable. At Perfect Fitness Gym, we combine modern equipment, scientific training methods, and a motivating
                   atmosphere to help you unlock your full potential and achieve long-lasting results.<br/>
                   Our gym is built on the belief that fitness should be a complete and personalized experience for everyone. We specialize in providing expert-guided strength training, advanced cardio programs, and scientifically designed weight-loss plans that deliver real results. With certified trainers, modern equipment, and customized workout routines, we ensure every member receives the support and motivation they need to reach their goals. Our gym also focuses on flexibility, mobility, and overall wellness through stretching sessions, functional training, and recovery support. Whether you are aiming to build muscle, lose weight, improve endurance, or simply stay active, our friendly environment and professional guidance make your fitness journey enjoyable, safe, and effective.</p>
         </div>
       <div data-aos="fade-up">

        <video className="gymvideo2" autoPlay muted loop playsInline> 
            <source src={gymVideo2}></source>
        </video>

       </div>

       <div className="div2">

        <p data-aos="zoom-in">Our<mark>Yoga Class </mark> offers a peaceful and energizing environment where you can reconnect with your body and mind.
             Led by skilled and certified instructors, each session includes a balanced combination of asanas, stretching,
              breathing practices, and guided relaxation. Our yoga program is suitable for all levels — from complete beginners 
              advanced practitioners — ensuring everyone receives personal attention and the right level of challenge. 
              Through consistent practice, you will experience improved flexibility, stronger muscles, better posture, 
               and enhanced balance. Beyond physical benefits, our classes also help reduce stress, calm the mind, and 
               increase mental clarity through meditation and mindful breathing techniques. Whether your goal is to relax,
               strengthen your body, relieve pain, or simply create a moment of peace in your day, our yoga sessions provide a
              holistic approach that nurtures both physical well-being and inner harmony.
             Join us and discover a refreshing path to a healthier lifestyle.</p>

             <video className="gymvideo3" autoPlay muted loop playsInline data-aos ="fade-up">
                <source src={gymVideo3}></source>
             </video>

             <div className="dv">

              <video className="bgvd" autoPlay loop muted>
                <source src={bgvideo}></source>
              </video>

             <div className="dv1" data-aos="fade-right"  data-aos-delay="500"> 

              <h2>BODY SHAPE</h2>

              <p>Our bodies come in various shapes and types. You could have the perfect hourglass shape, or have a cone body shape with large busts and thin legs. Or you could have an ectomorph body type and therefore be extremely skinny, or be an endomorph who tends to put on weight easily. But no matter what your body shape or type is, we have got you an extensive diet and workout routine that will help you stay in shape</p>

             </div>

             <div className="dv2" data-aos="zoom-in" data-aos-delay="500">

               <h2>EXTREME TRAINING</h2>

               <p>Extreme workouts for the serious fitness contender. See crazy workouts pins on the hottest exercises and fitness class. Personal trainers who push their clients to the max.Our Extreme Training Sessions are built for individuals who want to challenge themselves with structured, high-intensity workouts. Featuring dynamic drills, progressive overload routines, functional strength exercises, and guided coaching, this program helps you burn fat faster, build powerful muscles, and boost overall performance.</p>

             </div>

             <div className="dv3" data-aos="fade-left" data-aos-delay="500">

              <h2>BURN FAT</h2>
              <p>The most effective exercise to burn stomach fat is crunches. Crunches rank top when we talk of fat-burning exercises. When many people think of losing weight, one of the first things that comes to mind is getting a totally toned and taut tummy.-Training for burn fat</p>

             </div> 
             </div>
           
       </div>

             <button className="scrollArrowBtn" data-aos="fade-up" data-aos-delay="400"onClick={() => { document.querySelector(".homepage").scrollIntoView({ behavior: "smooth" });}}>⮝</button>

       </div>
       
    )
}
export default Home;