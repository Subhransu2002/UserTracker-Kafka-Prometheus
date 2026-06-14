import React from "react";
import NavBar from "./NavBar";
import img from "../assets/img.jpg";
import Card from "./Card";

function PaymentPage() {
  let head = "Pay To Book";
  let p1 = "You can choose any mode of payment";
  let text = `You left only one step behind to exprience jungle within you `;
  let b1 = "Pay Now";
  let b2 = "Summery ⏬";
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

  const onPayNow = () => {
    emitEvent("buy_now");
    alert("Payment Successful!");
  };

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

      {/* Position the card */}
      <div className="absolute top-50 left-40">
        <Card heading={head} p1={p1} text={text} b1={b1} b2={b2} onBookNow={onPayNow} />
      </div>
    </div>
  );
}

export default PaymentPage;
