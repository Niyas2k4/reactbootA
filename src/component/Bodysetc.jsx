import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar';

function Bodysetc() {
    const nowa = 60;
    const nowb = 80;
    const nowc = 40;
    const nowd = 90;
    const nowe = 40;
  return (
    <div>
<div className="setc row column" >
            <div className="mypro row-sm-12 col-md-6">
                    <div>
                        <h3>Illustrator </h3>
                        <ProgressBar now={nowa} label={`${nowa}%`} />

                    </div>
                    <div>
                        <h3>Photoshop </h3>
                        <ProgressBar now={nowb} label={`${nowb}%`} />

                    </div>
                    <div>
                        <h3>SEO </h3>
                        <ProgressBar now={nowc} label={`${nowc}%`} />

                    </div>
                    <div>
                        <h3>E-commerce </h3>
                        <ProgressBar now={nowd} label={`${nowd}%`} />

                    </div>
                    <div>
                        <h3>HTML </h3>
                        <ProgressBar now={nowe} label={`${nowe}%`} />

                    </div>


            </div>
            <div className=" col-md-6" style={{paddingTop:'4vh'}} >
                <div style={{padding:'20px',backgroundColor:'lightblue',height:'fit-content',lineHeight:'2rem'}}>
                    Lorem, ipsum dolor sit amet consectetur adipisicing Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur adipisicing. elit. Ipsam, consectetur adipisicing elit. Optio, odit!  pariatur ducimus architecto magnam temporibus voluptates libero accusantium in animi nobis molestiae omnis!

                </div>
                <div style={{display:'flex',flexDirection:'row',justifyContent:'end'}}>
                <div >
                    <h6>Sabu Sunny</h6>
                    <p>Editor</p>
                </div>
                        <div>
                            <img src="\src\assets\person3.jpg" alt="" style={{height:'12vh',borderRadius:'7rem'}} />
                        </div>
                </div>
            </div>
</div>

    </div>
  )
}

export default Bodysetc
