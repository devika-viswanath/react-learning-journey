import React from 'react'
import profileImg from "../assets/img.jpg";  
import "../styles/profile.css";

// const Profile = () => {
//   return (
//     <div className='profile'>
//      <h2 style={{ textAlign: "center", color: "red" }}>
//   User Profile
// </h2>

//       <img src={profileImg} alt="profile" className="profile-img"/>
//     </div>
//   )
// }
const Profile = ({ title, img }) => {
  return (
    <div className='profile'>
      <h2 style={{ textAlign: "center", color: "red" }}>
        {title}
      </h2>

      <img src={img} alt="profile" className="profile-img" />
    </div>
  )
}
export default Profile;
