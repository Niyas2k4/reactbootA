import React from 'react'
import { Link } from 'react-router-dom'

function Bodysetb() {
  return (
    <div className="b3">
      <div className="b2seta" >
        <img src="\src\assets\rocketsmall.png" />
        <h6 style={{color:'grey'}}>The Best Out There</h6>
        <h1 style={{color:'white'}}>See Our Feature</h1>
      </div>
      <div className="column row" style={{paddingLeft:'3rem',paddingRight:'3rem',textAlign:'center',justifyContent:'center'}}>
        <input type="text" placeholder="Enter Your Website's name" style={{padding:'8px',borderRadius:'14px'}} className="col-sm-4 row-sm-6 col-md-4"   />
        <Link to={"/mainpage"}><button style={{color:'white',backgroundColor:'red',borderRadius:'12px',border:'none'}} className="col-sm-2 col-md-2">Search</button></Link>
      </div>
      <div style={{textAlign:'center',paddingTopTop:'3cm'}}>
                <p style={{color:'white',marginTop:'3cm'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas possimus praesentium corrupti alias eligendi unde.</p>

      </div>
      
    </div>
  )
}

export default Bodysetb
