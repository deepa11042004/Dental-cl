const testimonialRepository = require("../repositories/testimonial.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");
const { deleteFile } = require("../middlewares/upload.middleware");

const testimonialService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await testimonialRepository.findAndCountAll({ limit, offset });
    return buildPaginationResult(result, page, limit);
  },

  async listPublic() {
    return testimonialRepository.findAllPublic();
  },

  async getById(id) {
    const testimonial = await testimonialRepository.findById(id);
    if (!testimonial) throw new AppError("Testimonial not found", 404);
    return testimonial;
  },

  async create(payload, imagePath, adminId) {
    return testimonialRepository.create({ ...payload, patient_image: imagePath, admin_id: adminId });
  },

  async update(id, payload, imagePath) {
    const testimonial = await this.getById(id);
    if (imagePath && testimonial.patient_image) deleteFile(testimonial.patient_image);

    return testimonialRepository.update(testimonial, {
      ...payload,
      ...(imagePath ? { patient_image: imagePath } : {}),
    });
  },

  async delete(id) {
    const testimonial = await this.getById(id);
    if (testimonial.patient_image) deleteFile(testimonial.patient_image);
    await testimonialRepository.delete(testimonial);
  },
};

module.exports = testimonialService;
