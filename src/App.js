import './App.css';
import Card from './components/card.jsx';
import CommentCard from './components/comment-card.jsx';
import { useState } from 'react';
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function App() {

  const [toggleComment, setToggleComment] = useState(false);

  useGSAP(() => {
    gsap.from(".hero", {
    y: -60,
    opacity: 0,
    duration: 2,
    delay: 0.5,
    ease: "power2.out",
    });

    gsap.from(".hero-text", {
      x: -100,
      opacity: 0,
      duration: 2,
      delay: 0.5,
      ease: "power2.out",
    });

    gsap.from(".phone-container", {
      x: 100,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });

    gsap.from(".second", {
      y: 100,
      opacity: 0,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });

    gsap.utils.toArray(".scroll-trigger").forEach((section) => {
      gsap.from(section, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
        },
      });
    });
  })


  return (
    <div>

      {/* First Section */}
      <div className="first">
        <div className="hero">
          <div className="logo"></div>
          <div className="title">Mybindle</div>
        </div>

        <div className="subhero">
          <div className="hero-text">
            <h1 className="hero-heading">Stay Connected <br /> Stay Social <br /> Stay You!</h1>
            <p className="hero-para">A place where friendships grow, communities thrive, and moments turn into unforgettable experiences. Whether you're looking to reconnect with old friends, build new relationships, or share what matters most to you – MyBindle is your home on the internet.</p>
            <button className="hero-btn">Get Started</button>
          </div>

          <div className="phone-container">
            <img src="/phone.png" className="phone" alt="" />
          </div>
        </div>
      </div>

      {/* Second Section */}
      <div className="second">

        <div className="second-text">
          <h2 className="second-heading">Features That Keep You Hooked!</h2>
          <p className="second-para">Meet, Chat, Share – Anytime, Anywhere!</p>
        </div>

        <div className="cards-container">
          {Card("🔥 Seamless Connections", "Stay in touch with friends, family, and like-minded people with just a tap.")}
          {Card("📸 Share Your Story", "Upload photos, videos, and updates to let the world know what’s happening in your life.")}
          {Card("💬 Real-Time Chat", "Whether it's a DM or a group conversation, connect instantly with smooth, lightning-fast messaging.")}
          {Card("🔒 Privacy First", "Your data, your control. We prioritize your privacy with world-class security.")}
          {Card("🌎 Discover & Explore", "Find trending content, join communities, and follow pages that match your interests.")}
          {Card("💼 Grow Your Business", "Use our platform to market your brand, connect with customers, and build meaningful relationships.")}
        </div>
      </div>

      {/* Third Section */}
      <div className="third scroll-trigger">

        <div className="third-left">
          <img src="/third-phone.png" alt="" className="third-image" />
        </div>

        <div className="third-right">
          <div className="third-text">
            <h2 className="third-heading">Where Every Click Sparks a Connection!</h2>
            <p className="third-para">A small act of kindness today can create a lifetime of impact for someone in need. Give from the heart and change a life!</p>
          </div>

          <div className="third-cards">
            <div className="third-card">
              <h3 className="tcard-heading">🎥 Short Videos & Reels</h3>
              <p className="tcard-para">Share engaging, bite-sized content that keeps everyone entertained.</p>
            </div>
            <div className="third-card">
              <h3 className="tcard-heading">🔔 Smart Notifications</h3>
              <p className="tcard-para">Stay updated on what matters without the noise.</p>
            </div>
            <div className="third-card">
              <h3 className="tcard-heading">👥 Interest-Based Communities</h3>
              <p className="tcard-para">Join groups and discussions that match your passion.</p>
            </div>
          </div>
        </div>

      </div>


      {/* Forth Section */}
      <div className="forth scroll-trigger">

        <div className="forth-text">
          <h2 className="forth-heading">How to Install Our App</h2>
          <p className="forth-para">Getting started is quick and easy! Follow these simple steps to install and start using MyBindle today.</p>
        </div>

        <div className="cards-container">
          {Card("Download ", "Open Play Store or App Store")}
          {Card("Install App ", "The app will install automatically.")}
          {Card("Ready to Use", "Sign up or log in to start exploring!")}
        </div>

      </div>


      {/* fifth Section */}
      <div className="fifth scroll-trigger">
        <div className="fifth-container">

          <div className="fifth-text">
            <h1>Be the Reason<br />Someone Smiles Today!</h1>
            <p>Your generosity can change lives by providing hope, support, and a brighter <br /> future. Donate today and make a difference!</p>

            <button className="donate-btn">Donate Now</button>
          </div>

          <div className="fifth-phones">
            <img
              src="/phone-2.png"
              alt=""
              className="phone3"
            />
            <img
              src="/phone-3.png"
              alt=""
              className="phone2"
            />
          </div>

        </div>
      </div>


      {/* sixth Section */}
      <div className="sixth scroll-trigger">

        <div className="sixth-heading">
          <h1>What Our Users Say</h1>
        </div>

        <div className="cards-container">
          {CommentCard("This platform changed the way I stay in touch with my friends and family. The interface is smooth, and I love how easy it is to share my moments!", "/dp1.png", "Emily R")}
          {CommentCard("Finally, a social network that understands what I need! The privacy features are a game-changer, and I feel safer sharing my life online", "/dp2.png", "Amit K")}
          {CommentCard("I joined just to explore, but now I can't imagine my day without it. The real-time chat and engaging communities make every interaction special!", "/dp3.png", "Sophie M")}
          {CommentCard("Running my small business has never been easier! This platform helped me connect with customers, promote my products, and grow my brand", "/dp4.png", "Javier L")}
          {CommentCard("The perfect blend of fun and functionality! Whether I want to go live, discover trending content, or just catch up with friends, everything is right here!", "/dp5.png", "Lucas T")}
          {CommentCard("I’ve tried many social platforms, but this one truly stands out! The experience feels personal, the connections feel real, and every feature just makes sense", "/dp6.png", "Nora S")}

          {toggleComment && 
            CommentCard("This platform changed the way I stay in touch with my friends and family. The interface is smooth, and I love how easy it is to share my moments!", "/dp1.png", "Nora S")
          }
          {toggleComment && 
            CommentCard("I joined just to explore, but now I can't imagine my day without it. The real-time chat and engaging communities make every interaction special!", "/dp2.png", "Nora S")
          }
          {toggleComment && 
            CommentCard("I’ve tried many social platforms, but this one truly stands out! The experience feels personal, the connections feel real, and every feature just makes sense", "/dp3.png", "Nora S")
          }
        </div>

        <div className="comment-btn-container">
          <button className="comment-btn" onClick={() => setToggleComment(!toggleComment)}>
            {toggleComment ? "See Less" : "See More"}
          </button>
        </div>

      </div>


      {/* seventh Section */}
      <div className="seventh scroll-trigger">
        <div className="seventh-container">

          <div className="seventh-text">
            <h1>Join the Fun – Download <br /> MyBindle Now!</h1>
            <p>Your Social Network, Your Way <br /> Download MyBindle Now and Be a Part <br /> of a Community That’s Always Evolving!</p>

            <div className="last-btns">
              <button className="last-btn">
                <img src="/apple.svg" alt="" className="apple" />
                <div className="apple-text">
                  <h5>Download on the</h5>
                  <h3>App Store</h3>
                </div>
              </button>
              <button className="last-btn">
                <img src="/playstore.svg" alt="" className="playstore" />
                <div className="playstore-text">
                  <h5>Get it on</h5>
                  <h3>Google Play</h3>
                </div>
              </button>
            </div>
          </div>

          <div className="seventh-phones">
            <img
              src="/last-phone1.png"
              alt=""
              className="last-phone1"
            />
            <img
              src="/last-phone2.png"
              alt=""
              className="last-phone2"
            />
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;
