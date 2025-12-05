import Greeting from "./components/Greeting";
import Welcome from "./components/Welcome";
import Profile from "./components/Profile";
import profileImg from "./assets/img.jpg";
import ProfileList from "./components/ProfileList";
import Task from "./components/Task";
import Event from "./components/Event";
import BookList from "./components/BookList";
import Counter from "./Counter";
import Users from "./components/Users";
import SimpleForm from "./components/SimpleForm";
import RegisterForm from "./components/RegisterForm";
import HeroSection from "./components/HeroSection";
function App() {
  return (
    <>
      <p style={{
        color: "blueviolet",
        fontWeight: "bold",
        fontSize: "20px"
      }}>
        Welcome to React development.
      </p>
      <h1 className="text-3xl font-bold underline">
        Hello world!
      </h1>

      {/* <Greeting />
      <Profile title="User Profile" img={profileImg} />

      <Welcome text="Welcome to React!" />
      <ProfileList />
      <Task/>
      <Event/> 
        <BookList /> 
        <Counter/> */}
      {/* <Users/> */}
      {/* <SimpleForm/>
      
      <RegisterForm/> */}
      <HeroSection/>
    </>
  );
}

export default App;
