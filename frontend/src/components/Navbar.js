import React, { useEffect, useState } from 'react'
import style from '../style/navbar.module.css'
import CarMenu from './CarMenu'
import 'react-loading-skeleton/dist/skeleton.css'
import { Link } from 'react-router-dom'
import MediaQuery from 'react-responsive'
import { Bag, BoxArrowRight, GeoAlt, Person } from 'react-bootstrap-icons'


const Navbar = () => {
  const [Hover, setHover] = useState(false);
  let [num, setNum] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [get_user_name , set_user_name] = useState(false)
  const userName = localStorage.getItem("UserName")
  useEffect(()=>{
    if (userName){
      set_user_name(true)
    }else{
      set_user_name(false)
    }
  },[])

  const mouseOver = () => {
    setHover(true);
  }
  const mouseLeave = () => {
    setHover(false);
  }
  let setNumber1 = () => {
    setNum(1);
  }
  let setNumber2 = () => {
    setNum(2);
  }
  let setNumber3 = () => {
    setNum(3);
  }
  let setNumber4 = () => {
    setNum(4);
  }
  let setNumber5 = () => {
    setNum(5);
  }
  let setNumber6 = () => {
    setNum(6);
  }
  let name = "911";
  let imagesrc;
  function check() {
    if (num === 1) {
      name = "718";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/718@2x.jpg";
    }
    else if (num === 2) {
      name = "911";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/911@2x.jpg";
    }
    else if (num === 3) {
      name = "Taycan";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/taycan@2x.jpg";
    }
    else if (num === 4) {
      name = "Panamera";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/panamera@2x.jpg";
    }
    else if (num === 5) {
      name = "Macan";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/macan@2x.jpg";
    }
    else if (num === 6) {
      name = "Cayenne";
      imagesrc = "https://nav.porsche.com/00BC524/series-assets/1024/cayenne@2x.jpg";
    }
  }

  const RenderOnlyProfile = ()=>{
    return(
      <>
        <li>
        <Link to="/Login">
          <img src="https://i.ibb.co/K0vQd1G/person.png" width="20px" height="20px" alt="My Porsche"/>My Porsche
        </Link>
        </li>
      </>
    )
  }

  const RenderOnlyName = ()=>{
    return(
      <>
        <li><img src="https://i.ibb.co/K0vQd1G/person.png" width="20px" height="20px" alt="My Porsche"/>{userName}</li>
      </>
    )
  }

  const logoutUser = () => {
    localStorage.removeItem("UserEmail");
    localStorage.removeItem("UserName");
    localStorage.removeItem("User_ID");
  
    set_user_name(null);  
  };
  

  function showMenuFunc() {
    showMenu ? setShowMenu(false) : setShowMenu(true)
  }

  return (
    <>
     <MediaQuery minWidth={1216}>
      <div className={style.navbar} >
        <Link to={'/'}>
          <img src="https://cdn.ui.porsche.com/porsche-design-system/marque/porsche-marque-trademark.medium.min.fff6e9b91481cc5b1fc6c9b62987ccaf@2x.webp" className={style.logo} alt="Logo"/>
        </Link>

        <div className={style.modelImager} > 
          <div id="one" onMouseOverCapture={() => { mouseOver(); setNumber1() }} onMouseLeave={mouseLeave} className={style.model} >
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/718@2x.jpg" width="100px" alt="718"/>
            <p>718</p>
          </div>
          <div id="two" onMouseOverCapture={() => { mouseOver(); setNumber2() }} onMouseLeave={mouseLeave} className={style.model}>
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/911@2x.jpg" width="100px" alt="911"/>
            <p>911</p>
          </div>
          <div onMouseOver={() => { mouseOver(); setNumber3() }} onMouseLeave={mouseLeave} className={style.model}>
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/taycan@2x.jpg" width="100px" alt='Taycan'/>
            <p>Taycan</p>
          </div>
          <div onMouseOver={() => { mouseOver(); setNumber4() }} onMouseLeave={mouseLeave} className={style.model}>
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/panamera@2x.jpg" width="100px" alt='Panamera'/>
            <p>Panamera</p>
          </div>
          <div onMouseOver={() => { mouseOver(); setNumber5() }} onMouseLeave={mouseLeave} className={style.model}>
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/macan@2x.jpg" width="100px" alt="Macan"/>
            <p>Macan</p>
          </div>
          <div onMouseOver={() => { mouseOver(); setNumber6() }} onMouseLeave={mouseLeave} className={style.model}>
            <img src="https://nav.porsche.com/00BC524/series-assets/1024/cayenne@2x.jpg" width="100px" alt="Cayenne"/>
            <p>Cayenne</p>
          </div>
        </div>
        <div className={style.links} >
          <ul>
            <li>
              <Link to="/Shop">
              <Bag/>  
              Shop
              </Link>
            </li>
            <li>
            <Link to ="https://www.google.com/maps/@31.5804111,74.3939335,15z?entry=ttu">
              <i class="bi bi-geo-alt"></i>
              <GeoAlt/>
              Dealers</Link>
            </li>
            {userName ? (
                <>
                  <li className={style.username}>
                    <Person/>
                    {userName}
                  </li>
                  <li onClick={logoutUser} className={style.logoutBtn}>
                    <BoxArrowRight/>
                    Logout</li>
                </>
              ) : (
                <li>
                  <Link to="/Login">
                    <img src="https://i.ibb.co/K0vQd1G/person.png" width="20" alt="Profile" />
                    My Porsche
                  </Link>
                </li>
              )}
          </ul>
        </div>
        <div className={style.btnContain} onClick={showMenuFunc}>
          <img src="https://i.ibb.co/B6HwVZd/menu.png" className={style.menuBtn} alt="Menu" />
        </div>
      </div>
      </MediaQuery>


     <MediaQuery maxWidth={1215}>
      <div className={style.navbar2} style={{height: !showMenu ? "50px" : "120vh", position: showMenu ? "relative" : "static" }}>
        <Link to={'/'}>
          <img src="https://i.ibb.co/wBWTfPw/Porsche-logo.png" alt="Logo" className={style.logo} />
        </Link>

        
        
          <div className={style.modelImages} style={{ display: !showMenu ? "none" : "flex", flexDirection: "row" }}>
            <div id="one" onMouseOverCapture={() => { mouseOver(); setNumber1() }} onMouseLeave={mouseLeave} className={style.model} > 
              <img src="https://i.ibb.co/W2m2cpR/718.jpg" alt="718" />
              <p>718</p>
            </div>
            <div id="two" onMouseOverCapture={() => { mouseOver(); setNumber2() }} onMouseLeave={mouseLeave} className={style.model}>
              <img src="https://i.ibb.co/B4dyXG7/911.jpg" alt="911"/>
              <p>911</p>
            </div>
            <div onMouseOver={() => { mouseOver(); setNumber3() }} onMouseLeave={mouseLeave} className={style.model}>
              <img src="https://i.ibb.co/25FzmxQ/taycan.jpg" alt="Taycan"/>
              <p>Taycan</p>
            </div>
            <div onMouseOver={() => { mouseOver(); setNumber4() }} onMouseLeave={mouseLeave} className={style.model}>
              <img src="https://i.ibb.co/JrFNvpf/panamera.jpg" alt="Panamera"/>
              <p>Panamera</p>
            </div>
            <div onMouseOver={() => { mouseOver(); setNumber5() }} onMouseLeave={mouseLeave} className={style.model}>
              <img src="https://i.ibb.co/tqSVJCR/macan.jpg" alt="Macan"/>
              <p>Macan</p>
            </div>
            <div onMouseOver={() => { mouseOver(); setNumber6() }} onMouseLeave={mouseLeave} className={style.model}>
              <img src="https://i.ibb.co/6swS1s3/cayenne.jpg" alt="Cayenee"/>
              <p>Cayenne</p>
            </div>
          </div>
        
        <div className={style.links} >
          <ul>
            <li><img src="https://i.ibb.co/RvQCXbk/shopping-bag.png" width="20px" height="20px" alt="Shop" />Shop</li>
            <li><img src="https://i.ibb.co/cc8LV03/location.png" width="20px" height="20px" alt="Dealers"/>Dealers</li>
            {userName ? (
                <>
                  <li className={style.username}>
                    <Person/>
                    {userName}
                  </li>
                  <li onClick={logoutUser} className={style.logoutBtn}>
                    <BoxArrowRight/>
                    Logout</li>
                </>
              ) : (
                <li>
                  <Link to="/Login">
                    <img src="https://i.ibb.co/K0vQd1G/person.png" width="20" alt="Profile" />
                    My Porsche
                  </Link>
                </li>
              )}
          </ul>
        </div>
        <div className={style.btnContain} onClick={showMenuFunc}>
          <img src="https://i.ibb.co/B6HwVZd/menu.png" alt="Menu" className={style.menuBtn} />
        </div>
      </div>
      </MediaQuery>
      {check()}

      {Hover && (
        <div onMouseOver={mouseOver} onMouseLeave={mouseLeave}>
          <CarMenu name={name} image={imagesrc} />
        </div>
      )}
    </>
  )
}

export default Navbar