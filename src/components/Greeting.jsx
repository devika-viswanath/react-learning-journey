import "../styles/Greeting.css";

const Greeting = () => {
  const hour = new Date().getHours();

  let message = "";
  let image = "";

  if (hour < 12) {
    message = "Good Morning 🌅";
    image = "/sun.jpg"; 
  } else if (hour < 18) {
    message = "Good Afternoon ☀️";
    image = "/sun.jpg";
  } else {
    message = "Good Evening 🌙";
    image = "/sun.jpg";
  }

  return (
    <>
      <h1 style={{ color: "purple", textAlign: "center" }}>
        {message}, Devika!
      </h1>

      <img 
        src={image}
        alt="Greeting"
        style={{
          width: "200px",
          display: "block",
          margin: "20px auto",
        }}
      />
    </>
  );
};

export default Greeting;
