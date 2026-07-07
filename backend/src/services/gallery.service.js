const galleryRepository = require("../repositories/gallery.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");
const { deleteFile } = require("../middlewares/upload.middleware");

const galleryService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await galleryRepository.findAndCountAll({ limit, offset, treatmentId: query.treatmentId });
    return buildPaginationResult(result, page, limit);
  },

  async listPublic() {
    return galleryRepository.findAllPublic();
  },

  async getById(id) {
    const gallery = await galleryRepository.findById(id);
    if (!gallery) throw new AppError("Gallery item not found", 404);
    return gallery;
  },

  async create(payload, images, adminId) {
    return galleryRepository.create({
      ...payload,
      before_image: images.before_image,
      after_image: images.after_image,
      admin_id: adminId,
    });
  },

  async update(id, payload, images) {
    const gallery = await this.getById(id);

    if (images.before_image && gallery.before_image) deleteFile(gallery.before_image);
    if (images.after_image && gallery.after_image) deleteFile(gallery.after_image);

    return galleryRepository.update(gallery, {
      ...payload,
      ...(images.before_image ? { before_image: images.before_image } : {}),
      ...(images.after_image ? { after_image: images.after_image } : {}),
    });
  },

  async delete(id) {
    const gallery = await this.getById(id);
    if (gallery.before_image) deleteFile(gallery.before_image);
    if (gallery.after_image) deleteFile(gallery.after_image);
    await galleryRepository.delete(gallery);
  },
};

module.exports = galleryService;
