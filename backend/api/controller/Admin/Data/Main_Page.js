const MainPageModel = require('../../../models/Admin/Data/Main_Page');
module.exports = {
    adddata:function(req , res ,next){
        let mainImages = null;
        if(req.files){
            if (req.files.mainimage) {
                mainImages = req.files.mainimage[0].filename;
            }
        }
        MainPageModel.create({
            name : req.body.name , 
            mainimage : mainImages
        } , (err)=>{
            if(!err){
                console.log("Data Inserted Successfully")
                res.send("Data Inserted Successfully")
            }
            else{
                console.log("Failed to Insert the Data")
                res.send("Failed to Insert the Data")
            }
        })
    },
    getdata:function(req,res){
        MainPageModel.find({},(err,result)=>{
            if(!err){
                console.log("Data Fetch Succesfully")
                res.send(result)
            }
            else{
                console.log("Error")
            }
        })
    },
    getonedata: function(req, res) {
        MainPageModel.findOne({
          name: req.body.name
        }, (err, result) => {
          if (err) {
            console.log("Error:", err);
            res.status(500).send("Data Fetch Failed");
          } else if (!result) {
            console.log("Document not found");
            res.status(404).send("Document not found");
          } else {
            console.log("Data Fetched Successfully:" , req.body.name , result);
            res.send(result);
          }
        });
    },
    updatedata: function (req, res) {
        let mainImages = null;
        if (req.files != null && req.files.mainimage) {
          mainImages = req.files.mainimage[0].filename;
        }
        
        const updateFields = {
          name: req.body.name,
        };
      
        if (mainImages) {
          updateFields.mainimage = mainImages;
        }
      
        MainPageModel.updateOne(
          { _id: req.body.carid },
          updateFields,
          (err, result) => {
            if (!err) {
              console.log("Data update successful - Model Page");
              res.send("Data update successful - Model Page");
            } else {
              console.log("Error in updating data - Model Page");
              res.send("Error in updating data - Model Page");
            }
          }
        );
      },
      
    deleteonedata:function(req, res){
        MainPageModel.deleteOne({
            name:req.body.name
        },(err)=>{
            if(!err){
                res.send("Data Deleted Successfully")
                console.log("Data Deleted Successfully")
            }
            else{
                console.log("Data Deleting Failed")
                res.send("Data Deleting Failed")
            }
        })
    } 
}