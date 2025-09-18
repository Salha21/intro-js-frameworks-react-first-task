import React from 'react'
import './ProfileCard.css'
import profile_icon from '../Assets/Salim_Mustapha_Dankaka.jpg'
import profile_pic from '../Assets/Hauwau_Shehu_Idris.jpg'
import profile_photo from '../Assets/Ahmad_Mustapha_Dankaka.jpg'

const ProfileCard = () => {
  return (
    <div>
    <div className='pc'>
        <div className="gradient"></div>
        <div className="profile-down">
        <img src={profile_icon} alt="" />
        <div className="profile-tittle">Salim Mustapha Dankaka</div>
        <div className="profile-description">Motivated and detail-oriented Software Developer Associate with a strong foundation in software engineering,
web development, AI application development, and SAP technology consulting. Originally trained in Anatomy,
with a demonstrated ability to pivot into tech through rigorous self-learning and multiple industry-recognized
certifications</div>
        <div className="profile-button"><a href="https://www.linkedin.com/in/salim-dankaka-31b7aa1b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">Contact Me</a></div>
       </div>
    </div>

    <div className='pc'>
        <div className="gradient"></div>
        <div className="profile-down">
        <img src={profile_pic} alt="" />
        <div className="profile-tittle">Hauwau Shehu Idris</div>
        <div className="profile-description">She is certified botanist from Ahmadu Bello, Zaria. Harmonious blend of my inner strength, and outer grace, a partner who illuminates the shared path of life. She is dedicated and chooses to walk beside me not out of obligation but out of genuine care and connection.</div>
        <div className="profile-button"><a href="mailto:hauwaushehuidris@gmail.com">Contact Me</a></div>
       </div>
    </div>

    <div className='pc'>
        <div className="gradient"></div>
        <div className="profile-down">
        <img src={profile_photo} alt="" />
        <div className="profile-tittle">Ahmad Mustapha Dankaka</div>
        <div className="profile-description">A brother of mine who committed to Help and support poor people and younger one. he is a politician, a businessman, cost expert, farmer and entrepreneur. Of all the above description, he is great and expert quantity survey with a recognized degree certificate from Bayero University Kano</div>
        <div className="profile-button"><a href="https://www.facebook.com/profile.php?id=100081740866842">Contact Me</a></div>
       </div>
    </div>
  </div>
  )
}


export default ProfileCard