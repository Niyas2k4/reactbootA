import React from 'react'
import { Link } from 'react-router-dom'

function Headset() {
  return (
    <div className="b1 row">
      <div className="contentsection d-lg-flex-column">
        <h1>
            Unbeatable <br /> Offers <br />
        </h1>
        <h6 style={{color:'white',paddingBottom:'1rem'}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec malesuada lorem maximus mauris scelerisque, at rutrum nulla dictum. Ut ac ligula sapien.
        </h6>
        <Link to={"/mainpage"}>
<button style={{color:'white',padding:'8px',backgroundColor:'red',borderRadius:'10px',border:'2px solid white',marginTop:'5px'}}>Get Your Plan</button>
        </Link>
      </div>
    </div>
  )
}

export default Headset
