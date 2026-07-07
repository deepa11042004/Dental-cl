const galleryService = require("../services/gallery.service");
const asyncHandler = require("../utils/asyncHandler");
const { sendSuccess } = require("../utils/apiResponse");
const { toRelativePath } = require("../middlewares/upload.middleware");
const sanitizeBody = require("../utils/sanitizeBody");

function extractImages(req) {
  return {
    before_image: toRelativePath("gallery", req.files?.before_image?.[0]),
    after_image: toRelativePath("gallery", req.files?.after_image?.[0]),
  };
}

const list = asyncHandler(async (req, res) => {
  const result = await galleryService.list(req.query);
  return sendSuccess(res, 200, "Gallery items fetched successfully", result);
});

const listPublic = asyncHandler(async (req, res) => {
  const items = await galleryService.listPublic();
  return sendSuccess(res, 200, "Gallery fetched successfully", items);
});

const getById = asyncHandler(async (req, res) => {
  const item = await galleryService.getById(req.params.id);
  return sendSuccess(res, 200, "Gallery item fetched successfully", item);
});

const create = asyncHandler(async (req, res) => {
  const item = await galleryService.create(sanitizeBody(req.body), extractImages(req), req.admin.id);
  return sendSuccess(res, 201, "Gallery item created successfully", item);
});

const update = asyncHandler(async (req, res) => {
  const item = await galleryService.update(req.params.id, sanitizeBody(req.body), extractImages(req));
  return sendSuccess(res, 200, "Gallery item updated successfully", item);
});

const remove = asyncHandler(async (req, res) => {
  await galleryService.delete(req.params.id);
  return sendSuccess(res, 200, "Gallery item deleted successfully", {});
});

module.exports = { list, listPublic, getById, create, update, remove };
