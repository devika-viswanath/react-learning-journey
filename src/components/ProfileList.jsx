import React from 'react'
import Profile from './Profile';
import contacts from '../data/contacts';

const ProfileList = () => {
    
  return (
    <div>
        {contacts.map((contact) => (
        <Profile
          key={contact.id}
          title={contact.name}
          img={contact.img}
        />
      ))}

    </div>
  )
}
export default ProfileList