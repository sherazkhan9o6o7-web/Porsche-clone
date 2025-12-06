import React, { useEffect, useState } from "react";
import style from "../../../../../../style/Dashboard.module.css";
import { PencilSquare, Trash } from "react-bootstrap-icons";
import { Sidebar } from "../../../Sidebar/Sidebar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const Data = () => {
  const navigate = useNavigate();
  const userLogin = localStorage.getItem("Admin");
  const [cardata, setCardata] = useState([]);
  const [closemodal, setCloseModal] = useState("none");
  const [carname, setCarNamr] = useState("");
  const [carid, setCarId] = useState("");
  const [carimage, setCarImage] = useState("");

  useEffect(() => {
    if (userLogin === "True" || userLogin === "true") {
      navigate("/Admin/Data");
    } else {
      navigate("/");
    }
  }, [navigate, userLogin]);

  const datamainpage = () => {
    navigate("/Admin/Data");
  };
  const datamodelpage = () => {
    navigate("/Admin/ModelData");
  };

  useEffect(() => {
    axios
      .get("http://localhost:3333/MainPage/Get")
      .then((res) => {
        setCardata(res.data);
      })
      .catch((err) => {
        console.log("Error Reteriving Data");
      });
  });

  const deleteProduct = (name) => {
    axios
      .delete("http://localhost:3333/MainPage/deleteone", { data: { name } })
      .then((response) => {
        alert("Deleted Successfully");
      })
      .catch((error) => {
        console.log("Error deleting the product", error);
      });
  };

  const carnameudpate = (e) => {
    setCarNamr(e.target.value);
  };
  const carimageupdate = (e) => {
    setCarImage(e.target.files[0]);
  };
  const openthemodal = (name, image,  _id) => {
    setCarId(_id);
    setCarNamr(name);
    setCarImage(image)
    setCloseModal("flex");
  };

  const UpdateDataSubmit = (e) => {
    e.preventDefault();
  
    if (carimage) {
      const formData = new FormData();
      formData.append("name", carname);
      formData.append("mainimage", carimage);
      formData.append("carid", carid);
  
      axios.put("http://localhost:3333/MainPage/update", formData)
        .then((res) => {
          console.log("Worked successfully");
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    } else {
      const dataToUpdate = {
        _id: carid,
        name: carname,
        mainimage: null // Set to null to ensure old image is not overwritten
      };
  
      axios.put("http://localhost:3333/MainPage/update", dataToUpdate)
        .then((res) => {
          console.log("Worked successfully");
        })
        .catch((err) => {
          console.log("Error:", err);
        });
    }
  };
  
  
  const closebutton = () => {
    setCloseModal("none");
  };
  return (
    <>
      <div className={style.maindashboard}>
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
            <table className={style.tableinsert}>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                {cardata.map((post, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{post.name}</td>
                    <td>
                      <button
                        className={style.btnEdit}
                        onClick={() => openthemodal(post.name, post.mainimage,post._id)}
                      >
                        <PencilSquare />
                      </button>
                    </td>
                    <td>
                      <button
                        className={style.btnDelete}
                        onClick={() => deleteProduct(post.name)}
                      >
                        <Trash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className={style.backgroundedit} style={{ display: closemodal }}>
          <div className={style.editmodal}>
            <div className={style.headermodal}>
              <h3 className={style.textmodal}>Main Modal</h3>
              <h4 onClick={closebutton} style={{ cursor: "pointer" }}>
                X
              </h4>
            </div>
            <form encType="multipart/form-data" className={style.formmodal}>
              <div className={style.namemodal}>
                <label>Name : </label>
                <input
                  type="text"
                  value={carname}
                  onChange={carnameudpate}
                  required
                />
              </div>
              <div className={style.namemodal}>
                <label>Name : </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={carimageupdate}
                  required
                />
              </div>
              <input
                type="submit"
                value="submit"
                className={style.buttonmodal}
                onClick={UpdateDataSubmit}
              />
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
