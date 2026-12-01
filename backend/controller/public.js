const doctor = require("../model/doctor");
const service = require("../model/service");


const get_doctor= async(req, res)=>{
    try{
        const doctors = await doctor.find();
        return res.status(200).json({doctors});
    }catch(e){
        return res.status(400).json({message:e.message});
    }
}

const get_single_doctor=async(req,res)=>{
  const {id}=req.params
  try{
      const data=await doctor.findById(id)
      if(!data)
      {
        return res.status(401).json({
          message:"cannot find doctor"
         
        })
      }
      return  res.status(202).json({
        message:"find doctor successfully",
        data:data

      })

  }
  catch(e){
    return res.status(400).json({message:e.message})



  }
}



const all_services = async (req, res) => {
  try {
    const user_service = await service.find();
    return res.status(200).json({ user_service });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const add_service = async (req, res) => {
  try {
    const { title, description, features, image, price } = req.body;
    if (!title || !description || !image) {
      return res.status(400).json({ message: "Title, description, and image are required" });
    }
    const created = await service.create({
      title,
      name: title,
      description,
      features: Array.isArray(features) ? features : [],
      image,
      price: Number(price) || 0,
    });
    return res.status(201).json({ message: "Service added successfully", service: created });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { all_services, add_service, get_doctor, get_single_doctor }; 