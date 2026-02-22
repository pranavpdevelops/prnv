import React from "react";
import "../styles/about.css";
import aboutvid from"../images/5319855-uhd_3840_2160_25fps.mp4"
import img2 from "../images/gym11.jpg";
import img3 from "../images/gym10.jpg";
import img4 from"../images/pexels-mralpha-13211582.jpg";


const About =()=>{

    return(

        <div className="about">

            <video className="aboutvideo" autoPlay loop muted playsInline>
                <source src={aboutvid}></source>
            </video>

            <div className="abt" >

            <h2>ABOUT US</h2>
            <p>Welcome to PERFECT Fitness & Training, your destination for strength, endurance, and transformation.
                We believe fitness is more than just lifting weights — it’s about building discipline, confidence, and a lifestyle of wellness.
                Our mission is to help you reach your full potential,
                whether you’re a beginner taking your first step or an athlete aiming for peak performance. 
                With personalized training programs, expert coaches, and a motivating environment, 
                we ensure that every workout brings you closer to your goals.At Perfect Fitness Club, we’re all about igniting your passion for fitness and community. Born from a vision of strength, determination, and shared growth,
                our club is a place where everyone — whether you’re just starting out or pushing your limits — belongs. We value energy, commitment, and transformation, and we’re dedicated to helping you build powerful habits that last.
                With expert coaches, dynamic group classes, and personalized training plans, we make sure every workout is meaningful. But more than just muscle, we help you cultivate resilience, confidence, and a sense of belonging. Join us at Perfect Fitness Club 
                — let’s get stronger together, one rep at a time.Our mission is to deliver a top-tier fitness experience grounded in integrity, excellence, and support. Whether you’re a beginner seeking direction or an experienced athlete refining your skills,
                 our certified trainers provide tailored coaching and carefully designed programs to help you reach your goals safely and effectively. We combine modern equipment, structured classes, and personalized guidance to ensure consistent progress. At Perfect Fitness Club, you’re not just working out — you’re investing in your long-term health, confidence, and well-being. We’re serious about results, and serious about you </p>

                
                <div className="abt2" data-aos="fade-up" data-aos-delay="300">

                <h2>⚡ What Makes Us Different</h2>
                 <p>
                    Expert Coaches: Our team of professional trainers are highly skilled,
                     motivating, and supportive. They focus on proper technique, safe training, and progressive improvement.
                     Modern Equipment: From advanced strength machines to functional training zones,
                     we use the latest technology to deliver efficient workouts.
                     Personalized Programs: Every fitness level is welcome.
                     Whether you’re a beginner or a pro, we create a plan that fits you perfectly.
                     Supportive Environment: We’re more than just a gym — we’re a family. You’ll find positivity,
                     encouragement, and a team that pushes you to be your best.
                     Nutrition & Lifestyle Coaching: True fitness starts from within.
                     Our experts provide meal plans, wellness guidance, and recovery strategies to complement your training.Our team of certified trainers supports every fitness level, from beginners to advanced athletes. We customize workout plans based on your goals — whether it's fat loss, muscle building, strength training, transformation, flexibility, or overall fitness improvement.With dedicated spaces for weight training, cardio, functional workouts, yoga, and personal coaching, we bring every fitness need under one roof. Our atmosphere is energetic, positive, and designed to push you to become your best self.We believe fitness should be enjoyable, challenging, and life-changing.At Perfect Fitness Gym, every rep, every step, and every drop of effort leads you closer to a healthier, stronger version of yourself.
            
                    </p>

                    </div>

                         <div className="pic">

                         <img src={img2} alt="rr" className="img2" data-aos="fade-left"></img>
                         <img src={img3} alt="rr" className="img3" data-aos="fade-right"></img>

                         </div>

                         <div>
                            <img src={img4} alt="rr" className="img4" data-aos="fade-up" data-aos-delay="100"></img>
                         </div>

                         <div className="dv10" data-aos="fade-up" data-aos-delay="300" >

                            <h2 style={{position:"relative",right:"500px"}}>Confidence</h2>
                        <p>"Confidence is not something you find overnight—it is something you build through effort, consistency, and courage. Every time you step into the gym, you challenge your limits and strengthen the belief you have in yourself. Confidence grows when you choose discipline over excuses, growth over comfort, and progress over fear. It is built through moments when you push one more rep, run one more minute, or try something you once thought you couldn’t.
                             At Perfect Fitness Gym, we guide you to discover that strength. Over time, your actions shape your mindset, your mindset shapes your confidence, and your confidence shapes the person you become. True confidence shines not because you are perfect, but because you never stop improving."</p>

                        <h2 style={{position:"relative",right:"500px"}}>Discipline</h2>
                        <p> "Discipline is the foundation of every transformation. It is the quiet force that drives you to show up, stay committed, and push forward—even when motivation fades. Discipline isn’t about being perfect; it’s about choosing progress every single day. It’s waking up early, keeping your promises to yourself, and doing the work no matter how you feel.
                             Inside the gym, discipline turns small efforts into big results and consistent actions into lasting change. At Perfect Fitness Gym, we help you build a disciplined mindset—one that teaches you to stay focused, remain patient, and trust the process. Over time, discipline becomes a lifestyle, shaping not just your body, but your character, mindset, and future. True discipline is not just training your muscles—it is training your mind to never give up."</p>

                         <button className="scrollArrowBtn" data-aos="fade-up" onClick={() => { document.querySelector(".about").scrollIntoView({ behavior: "smooth" });}}>⮝ </button>
                         
                         </div>
                    </div>
        </div>
    )
}
export default About;