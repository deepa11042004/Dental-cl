const contactInquiryService = require("../services/contactInquiry.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const sanitizeBody = require("../utils/sanitizeBody");

const list = asyncHandler(async (req, res) => {
  const result = await contactInquiryService.list(req.query);
  return sendSuccess(res, 200, "Inquiries fetched successfully", result);
});

const getById = asyncHandler(async (req, res) => {
  const inquiry = await contactInquiryService.getById(req.params.id);
  return sendSuccess(res, 200, "Inquiry fetched successfully", inquiry);
});

const create = asyncHandler(async (req, res) => {
  const inquiry = await contactInquiryService.create(sanitizeBody(req.body), null);
  return sendSuccess(res, 201, "Inquiry submitted successfully", inquiry);
});

const updateStatus = asyncHandler(async (req, res) => {
  const inquiry = await contactInquiryService.updateStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, "Inquiry status updated successfully", inquiry);
});

const remove = asyncHandler(async (req, res) => {
  await contactInquiryService.delete(req.params.id);
  return sendSuccess(res, 200, "Inquiry deleted successfully", {});
});

module.exports = { list, getById, create, updateStatus, remove };
