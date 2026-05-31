import React from "react";
import { Bookmark } from "lucide-react";

const Cards = ({logo,name,date,post,type,level,salary,location}) => {
  return (
    <div className="main">
      <div className="main-box">
        <div className="header">
          <div className="header-1">
            <img
              src={logo}
              alt=""
            />
            <button>
              Save <Bookmark size={15} color="black" />
            </button>
          </div>
        </div>
        <div className="middle">
          <div className="middle-1">
            <h3>{name}</h3>
            <h4>{date}</h4>
          </div>
          <h1>{post}</h1>
          <div className="middle-2">
            <button>{type}</button>
            <button>{level}</button>
          </div>
        </div>
        <div className="futtar">
          <div className="start">
            <h4>{salary}</h4>
            <h5>{location}</h5>
          </div>
          <button>Apply now</button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
