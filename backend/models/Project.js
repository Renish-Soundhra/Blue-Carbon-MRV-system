const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  // Basic Information
  projectName: { type: String, required: true },
  projectDescription: { type: String, required: true },
  ecosystemType: { type: String, required: true },
  projectType: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  projectScale: String,
  expectedSequestration: Number,
  projectPartners: String,
  fundingSource: String,
  certifications: { type: Object, default: {} },

  // Location Details
  country: { type: String, required: true },
  region: { type: String, required: true },
  city: { type: String, required: true },
  postalCode: String,
  waterBodyType: { type: String, required: true },
  waterBodyName: String,
  centerLatitude: { type: Number, required: true, min: -90, max: 90 },
  centerLongitude: { type: Number, required: true, min: -180, max: 180 },
  coordinates: [{ type: [Number], index: '2dsphere' }],
  elevation: Number,
  distanceFromCoast: Number,
  siteAccess: String,

  // Technical Specifications
  methodology: { type: String, required: true },
  customMethodologyName: String,
  customMethodologyDescription: String,
  methodologyVersion: String,
  creditingPeriod: String,
  methodologyParameters: String,
  baselineCarbon: { type: Number, required: true, min: 0 },
  baselineDate: { type: Date, required: true },
  abovegroundBiomass: Number,
  belowgroundBiomass: Number,
  soilCarbon: Number,
  baselineMethodology: String,
  monitoringFrequency: { type: String, required: true },
  customMonitoringSchedule: String,
  measurementMethods: [{ type: String }],
  qualityStandards: String,
  uncertaintyLevel: Number,
  qualityControlProcedures: String,
  environmentalRisks: String,
  technicalRisks: String,
  riskMitigation: String,

  // Documentation
  satellite_imagery: [{ type: String }],
  iot_data: [{ type: String }],
  field_measurements: [{ type: String }],
  project_documents: [{ type: String }],
  baseline_studies: [{ type: String }],
  monitoring_protocols: [{ type: String }],

  // Metadata
  status: { type: String, default: 'draft', enum: ['draft', 'submitted', 'under_review', 'approved', 'rejected'] },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt field before saving
projectSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Project', projectSchema);
