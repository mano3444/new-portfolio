import React from 'react'
import './mywork.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data.js'
import arrow_icon from '../../assets/arrow_icon.svg'

const Mywork = () => {
  return (
    <div id='work' className="mywork">
       <div className="mywork-title">
        <h1> My Latest Work</h1>
        <img src={theme_pattern} alt="" />
        
       </div>
       <div className="mywork-container">
         {mywork_data.map((work,index)=>{
          return  <a key={index} target='_blank' href={work.w_link} rel="noopener noreferrer" >
            <img key={index} src={work.w_img} alt="" />
          </a>
        })}
       </div>
       <div className="mywork-showmore">
        <p>Show More</p>
        <img src={arrow_icon} alt="" />
       </div>
    </div>
  )
}

export default Mywork ;
