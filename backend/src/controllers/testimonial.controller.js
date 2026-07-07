const testimonialService = require("../services/testimonial.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

const list = asyncHandler(async (req, res) => {
  const result = await testimonialService.list(req.query);
  return sendSuccess(res, 200, "Testimonials fetched successfully", result);
});

const listPublic = asyncHandler(async (req, res) => {
  const testimonials = await testimonialService.listPublic();
  return sendSuccess(res, 200, "Testimonials fetched successfully", testimonials);
});

const getById = asyncHandler(async (req, res) => {
  const testimonial = await testimonialService.getById(req.params.id);
  return sendSuccess(res, 200, "Testimonial fetched successfully", testimonial);
});

const create = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("testimonials", req.file);
  const testimonial = await testimonialService.create(sanitizeBody(req.body), imagePath, req.admin.id);
  return sendSuccess(res, 201, "Testimonial created successfully", testimonial);
});

const update = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("testimonials", req.file);
  const testimonial = await testimonialService.update(req.params.id, sanitizeBody(req.body), imagePath);
  return sendSuccess(res, 200, "Testimonial updated successfully", testimonial);
});

const remove = asyncHandler(async (req, res) => {
  await testimonialService.delete(req.params.id);
  return sendSuccess(res, 200, "Testimonial deleted successfully", {});
});

module.exports = { list, listPublic, getById, create, update, remove };
