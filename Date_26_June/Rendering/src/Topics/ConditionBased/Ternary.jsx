import React from 'react'
import defaultImage from '../../assets/default.png'


const Ternary = () => {

  let SRC = 'https://scontent-bom2-3.xx.fbcdn.net/v/t1.6435-9/204728314_342326114151899_1570362140080378484_n.jpg?stp=dst-jpg_tt6&cstp=mx1080x1080&ctp=s1080x1080&_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_ohc=AelZ08vxk_kQ7kNvwHept84&_nc_oc=AdoC8cTuf4MRHdbcK2ycTDtbuQc3Xc3vIee-_zAb3BruTuV4QVmSW-hPN7Ybdshw_eI&_nc_zt=23&_nc_ht=scontent-bom2-3.xx&_nc_gid=a_A9FcHpxKTIFbkqSDEBfA&_nc_ss=7b2a8&oh=00_Af_TsRNaCGF-DVuo18aWkrWDU0AwZ54DAvFcCtn21qMOTg&oe=6A65AC16'

  return (
    <>
    <img src={SRC || defaultImage} alt="image not loaded" />
    </>
  )
}

export default Ternary