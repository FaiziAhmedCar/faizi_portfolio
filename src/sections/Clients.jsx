import React from "react";
import { clientReviews } from "../constants";
import { cloudifyUrl } from "../lib/cloudify";

const Clients = ({ reviews = clientReviews }) => {
  const reviewList = reviews.length > 0 ? reviews : clientReviews;
  return (
    <section className="c-space my-20">
      <h3 className="head-text">My Work Experience</h3>
      <div className="client-container">
        {reviewList.map(({ _id, id, name, position, img, review }) => (
          <div key={_id || id} className="client-review">
            <div>
              <p className="text-white font-light">{review}</p>
              <div className="client-content">
                <div className="flex gap-3">
                  <img src={img} alt={name} className="w-12 h-12 rounded-full" />
                  <div className="flex flex-col">
                    <p className="font-semibold text-white-800 " >{name}</p>
                    <p className="text-white-500 md:text-base text-sm font-sm" >{position}</p>
                  </div>
                </div>
                <div className="flex self-end items-center gap-2" >
                  {Array.from({ length: 5 }).map((_, index) => (
                 <img  key={index} src={cloudifyUrl("./assets/star.png")} alt="star" className="w-5 h-5" />   
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
