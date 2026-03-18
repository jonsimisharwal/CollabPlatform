const Incident= require("../models/Incident")

//create incident
exports.createIncident= async(incidentData)=>{
    const incident= await Incident.create(incidentData);
    return incident;
}

//get all incidents(with filters)

exports.getAllIncidents=async(query)=>{
    let filter={};
    if(query.severity){
        filter.severity=query.severity;
    }
    if(query.status){
        filter.status=query.status;
    }
    const incidents= (await Incident.find(filter)).toSorted({createdAt: -1});
    return incidents;
}

// get incident by id 
exports.getIncidentById= async(incidentId)=>{
    const incident= await Incident.findById(incidentId);
    return incident;
}

//update incident
exports.updateIncident=async(incidentId,updateData)=>{
    const updatedincident=await Incident.findByIdAndUpdate(
        incidentId,
    updateId,
     {new:true});// return the updated document
     return updatedincident;
}

//delete incident
exports.deleteIncident=async(incidentId)=>{
    const deletedincident=await Incident.findByIdAndDelete(
        incidentId
    );
    return deletedincident;
}