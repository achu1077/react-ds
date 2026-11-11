import React from "react";
import plu from "../assets/plus.svg";
import tum from "../assets/thumbs-up.svg";
import MovieCard from "../component/MovieCard";



import './movies.css'

function Movies() {
  return (


  <div className="banner">
  

    <div className="video-container">
<video className="my-video" autoPlay="autoplay" controls  
     >
       <source  src="src/assets/InShot_20261109_142125059.mp4" type="video/mp4"></source>
       
      </video>
      
        
        </div>
    
        
     
     <div className="movie-buttons">
          <button className="play-btn">
            Play
          </button>
          <button className="icon-btn">   
          <img src={plu} alt="My List" />
          </button>
          <button className="icon-btn"><img src={tum} alt="Like" /></button>
          
    
       </div>
         <div className="content">
        <div className="side1"><div className="media-container">
    <div className="meta-info">
        <div className="year">2025</div>
        <div className="seasons">5 Seasons</div>
        <div className="badge-icon">HD</div>
        <div className="ad-icon">AD)))</div>
        <div className="chat-icon">☁️</div>
      </div>
  <div className="rating-info">
        <span className="maturity-rating">U/A 16+</span>
        <span className="content-warnings">violence, gore, tobacco use</span>
      </div>
    </div>
            <p className="info">
                In 1983, a boy vanishes from a sleepy town.
              To find him, his friends put their courage
              to the test — but a dark force lurks
              under the surface.
              </p>
              </div>
          <div className="side2">
          <div className="cast">
            <p>
              <h2>Cast:</h2> Winona Ryder,David Harbour,Millie Bobby Brown
            </p>

            <p>
              <h2>Genres:</h2> TV Drama,US Sci-Fi TV
            </p>

            <p>
              <h2>This Show Is:</h2>Ominous,Nostalgic,Scary
            </p>
          </div></div>
          </div>
          <MovieCard></MovieCard>
        </div>

        
     
            
      
       
  
  )
}

export default Movies