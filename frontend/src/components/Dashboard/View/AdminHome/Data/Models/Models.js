import React, { useEffect, useState } from "react";
import style from "../../../../../../style/Dashboard.module.css";
import { PencilSquare, Trash } from "react-bootstrap-icons";
import { Sidebar } from "../../../Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const MODELS = () => {
  const navigate = useNavigate();
  const userLogin = localStorage.getItem("Admin");
  const [closemodal, setCloseModal] = useState("none");

  const [carname , setCarName] = useState("")
  const [price , setPrice] = useState("")
  const [carmilage , setMilage] = useState("")
  const [power , setPower] = useState("")
  const [carmodel , setModel] = useState("")
  const [carId ,  setCarId] = useState("")

  useEffect(() => {
    if (userLogin === "True" || userLogin === "true") {
      navigate("/Admin/ModelData");
    } else {
      navigate("/");
    }
  }, [navigate, userLogin]);

  const [cardata, setCardata] = useState([]);
  const deletemodel = (name, model, color) => {
    axios
      .delete("http://localhost:3333/ModelPage/Delete", {
        params: { name, model, color },
      })
      .then((res) => {
        console.log(res.data);
        window.location.reload("");
      })
      .catch((err) => {
        console.log("Error : ", err);
      });
  };
  const datamainpage = () => {
    navigate("/Admin/Data");
  };
  const datamodelpage = () => {
    navigate("/Admin/ModelData");
  };

  const fetchData = async () => {
    const { data } = await axios.get("http://localhost:3333/ModelPage/GetAll");
    setCardata(data);
    console.log(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openthemodal = (name , model , price , milage , power,_id) => {
    setCarId(_id);
    setCarName(name);
    setMilage(milage);
    setPrice(price);
    setPower(power);
    setModel(model);
    setCloseModal("flex");
  };
  const closebutton = () => {
    setCloseModal("none");
  };

  const carmodelupdate = (e)=>{
    setModel(e.target.value)

  }
  const carpriceupdate = (e)=>{
    setPrice(e.target.value)

  }
  const carpowerupdate = (e)=>{
    setPower(e.target.value)

  }
  const carmilageupdate = (e)=>{
    setMilage(e.target.value)

  }

  const modelupdate = (e)=>{
    e.preventDefault();
    const data = {
      carid : carId,
      name : carname,
      milage : carmilage,
      power : power,
      model : carmodel,
      price : price
    }
    // const Formdata = new FormData();
    // Formdata.append("carid" , carId)
    // Formdata.append("name", carname)
    // Formdata.append("milage" , carmilage)
    // Formdata.append("power",power)
    // Formdata.append("model",carmodel)
    // Formdata.append("price",price)

    axios.put("http://localhost:3333/ModelPage/Update",data)
    .then((res)=>{
      console.log("Data updated successfully on model page")
    })
    .catch((err)=>{
      console.log("Failed to update the data on Model Page")
    })
  }
  return (
    <>
      <div className={style.dashboardmain}>
        <div className={style.dashboardleft}>
          <Sidebar />
        </div>
        <div className={style.dashboardRight}>
          <h1>Data</h1>
          <div className={style.dashboardbtn}>
            <button onClick={datamainpage}>MAIN PAGE</button>
            <button onClick={datamodelpage}>MODELS PAGE</button>
          </div>
          <div className={style.tableContainer}>
            <table className={style.tableinsert}>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Price</th>
                <th>Milage</th>
                <th>Power</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {cardata.map((post, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{post.name + " " + post.model + " " + post.color}</td>
                  <td>{post.price}</td>
                  <td>{post.milage}</td>
                  <td>{post.maxpower}</td>
                  <td>
                    <button
                      className={style.btnEdit}
                      onClick={() => openthemodal(post.name, post.model , post.price , post.milage , post.maxpower,post._id)}
                    >
                      <PencilSquare />
                    </button>
                  </td>
                  <td>
                    <button
                      className={style.btnDelete}
                      onClick={() =>
                        deletemodel(post.name, post.model, post.color)
                      }
                    >
                      <Trash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table></div>
        </div>
        
        <div className={style.backgroundedit} style={{ display: closemodal }}>
          <div className={style.editmodal}>
            <div className={style.headermodal}>
              <h3 className={style.textmodal}>Model Modal</h3>
              <h4 onClick={closebutton} style={{ cursor: "pointer" }}>
                X
              </h4>
            </div>
            <form className={style.formmodal}>
              <div className={style.namemodal}>
                <label>Name : </label>
                <input type="text" value={carname} disabled/>
              </div>
              <div className={style.namemodal}>
                <label>Model : </label>
                <input type="text" value={carmodel} onChange={carmodelupdate}/>
              </div>
              <div className={style.namemodal}>
                <label>Price : </label>
                <input type="number" value={price} onChange={carpriceupdate}/>
              </div>
              <div className={style.namemodal}>
                <label>Power : </label>
                <input type="number" value={power} onChange={carpowerupdate}/>
              </div>
              <div className={style.namemodal}>
                <label>Milage : </label>
                <input type="number" value={carmilage} onChange={carmilageupdate}/>
              </div>
              <input
                type="submit"
                value="submit"
                onClick={modelupdate}
                className={style.buttonmodal}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
