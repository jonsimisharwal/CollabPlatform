const express=require('express');
const router= express.Router();

const incidentController= require('../controllers/incidentContoller');
const authMiddleware= require('../middleware/authMiddleware');

//create incident
router.post("/create",authMiddleware,incidentController.createIncident);

//get All incident
router.get("/incidents",authMiddleware,incidentController.getIncidentById);

//get single incident
router.get("/:id",authMiddleware,incidentController.getIncidentById);

//update incident
router.put("/update/:id", authMiddleware,incidentController.updateIncident);

//delete incident
router.put("/delete/:id",authMiddleware,incidentController.deleteIncident);

module.exports= router;