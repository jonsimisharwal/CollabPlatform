const incidentService=require("../services/incidentService");

//create incident
exports.createIncident=async(req,res)=>{
    try{
        const incidentData={
            ...req.body,
            reportedBy:req.user.userId
        };
        const incident=await incidentService.createIncident(incidentData);

        res.status(201).json({
            success:true,
            data:incident
        });
    }catch(error){
        res.status(500).json({message: error.message});
    }
};

// Get All Incidents
exports.getAllIncidents=async(req,res)=>{
    try{
        const incidents=await incidentService.getAllIncidents(req.query);
        res.status(200).json({
            success:true,
            data:incidents
        });
    }catch(error){
        res.status(500).json({message : error.message});
    }
};

//get incident by id
exports.getIncidentById=async(req,res)=>{
    try{
        const incident=await incidentService.getIncidentById(req.params.id);
        if(!incident){
            return res.status(404).json({ message:"Incident not found"});
        }
        res.status(200).json({
            success:true,
            data:incident
        });
    }catch(error){
        res.status(500).json({ message: error.message});
    }
};

//update incident
exports.updateIncident=async(req,res)=>{
    try{
    const incident=await incidentService.updateIncident(req.params.id,req.body);
    if(!incident){
        return res.status(404).json({message: "Incident not found"});
    }
    res.status(200).json({
        success:true,
        data:incident
    });
}catch(error){
    res.status(500).json({message: error.message});
}
};

//delete incident 
exports.deleteIncident= async(req,res)=>{
    try{
        const incident=await incidentService.deleteIncident(req.params.id);
        if(!incident){
            return res.statis(404).json({ message : "Incident not found"});
        }
        res.status(200).json({
            success:true,
            message:"Incident deleted successfully"
        });
    }catch(error){
        res.status(500).json({message: error.message});
    }
};



