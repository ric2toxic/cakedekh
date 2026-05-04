import React, { useEffect } from 'react';
import { MAINTENANCE_MESSAGE_TO_SHOW } from '../app/constants';
import './index.css';

const Maintenance = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    }
  }, []);

  return (
    <div className="maintenance_page">
      <span class="backtohomeclr">
        <a href="https://www.expressgst.com"> &lt; Back to Home </a>
      </span>
      <div class="mainwrapp">
        <h4 class="maintoptitle">Under Maintenance</h4>
        <h5 class="subtitll">We'll Be Back Soon!</h5>
        <div class="animationBox">
        <lottie-player src="https://assets7.lottiefiles.com/packages/lf20_r0tkeuzo.json"  
background="transparent"  speed="1.5"  style={{ width: "500px", height: "500px" }}  loop  autoplay></lottie-player>
        </div>


        <p class="bootomtext" dangerouslySetInnerHTML={{ __html: MAINTENANCE_MESSAGE_TO_SHOW }}></p>
        
      </div>
    </div>
  );
}

export default Maintenance;