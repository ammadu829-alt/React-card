import React from 'react';

const Card = (props) => {
    console.log(props)
  return (
     
    <div className="card">
       <img src={props.img} alt="profile" />
       <h1>{props.user},{props.age}</h1>
        <p>Lorem ipsum my university is fast and i am doing cs in computer science </p>
        <button>View profile</button>
      </div>
      
  )
}

export default Card;
