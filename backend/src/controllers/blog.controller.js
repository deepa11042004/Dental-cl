const blogService = require("../services/blog.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

const list = asyncHandler(async (req, res) => {
  const result = await blogService.list(req.query);
  return sendSuccess(res, 200, "Blogs fetched successfully", result);
});

const listPublished = asyncHandler(async (req, res) => {
  const blogs = await blogService.listPublished();
  return sendSuccess(res, 200, "Blogs fetched successfully", blogs);
});

const getById = asyncHandler(async (req, res) => {
  const blog = await blogService.getById(req.params.id);
  return sendSuccess(res, 200, "Blog fetched successfully", blog);
});

const getBySlug = asyncHandler(async (req, res) => {
  const blog = await blogService.getBySlug(req.params.slug);
  return sendSuccess(res, 200, "Blog fetched successfully", blog);
});

const create = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("blogs", req.file);
  const blog = await blogService.create(sanitizeBody(req.body), imagePath, req.admin.id);
  return sendSuccess(res, 201, "Blog created successfully", blog);
});

const update = asyncHandler(async (req, res) => {
  const imagePath = toRelativePath("blogs", req.file);
  const blog = await blogService.update(req.params.id, sanitizeBody(req.body), imagePath);
  return sendSuccess(res, 200, "Blog updated successfully", blog);
});

const updateStatus = asyncHandler(async (req, res) => {
  const blog = await blogService.updateStatus(req.params.id, req.body.status);
  return sendSuccess(res, 200, "Blog status updated successfully", blog);
});

const remove = asyncHandler(async (req, res) => {
  await blogService.delete(req.params.id);
  return sendSuccess(res, 200, "Blog deleted successfully", {});
});

module.exports = { list, listPublished, getById, getBySlug, create, update, updateStatus, remove };
