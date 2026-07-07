const dashboardService = require("../services/dashboard.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");

// GET /api/dashboard — counts + recent appointments/patients for the admin dashboard.
const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getSummary();
  return sendSuccess(res, 200, "Dashboard summary fetched successfully", summary);
});

module.exports = { getSummary };
