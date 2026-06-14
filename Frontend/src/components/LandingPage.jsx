import React from "react";
import NavBar from "./NavBar";
import img from "../assets/img.jpg";
import Card from "./Card";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const emitEvent = (eventName) => {
    fetch("http://localhost:8080/producer/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ eventName }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        console.log("Event emitted successfully:", eventName);
      })
      .catch((error) => {
        console.error("Error emitting event:", error);
      });
  };

  const onBookNow = () => {
    emitEvent("enroll_now");
    navigate("/payment");
  };

  let head = "Connect To Nature";
  let p1 = "Feel the Nature 🌿";
  let text = `Come and stay here to reconnect with nature, detox from the digital
            world, and experience indigenous culture in a peaceful and
            refreshing environment.`;
  let b1 = "Book Now";
  let b2 = "Details ⏬";


  return (
    <div
      className="relative min-h-screen"
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <NavBar />

      <div className="absolute top-50 left-40">
        <Card
          heading={head}
          p1={p1}
          text={text}
          b1={b1}
          b2={b2}
          onBookNow={onBookNow}
        />
      </div>
    </div>
  );
}

export default LandingPage;
