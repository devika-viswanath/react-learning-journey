import reactlogo from '../assets/react.svg'


const Welcome = ({ text }) => {
  return (
    <>
      <h1 style={{
        color: 'rosybrown',
        fontSize: "28px",
        fontWeight: "bold",
        textAlign: "center",
        marginTop: "20px"
      }}>
        {text}
      </h1>

      <img 
        src={reactlogo} 
        alt="React Logo"
        style={{
          width: "150px",
          display: "block",
          margin: "20px auto"
        }}
      />
    </>
  );
};

export default Welcome;
