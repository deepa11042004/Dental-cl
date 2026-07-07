const treatmentRepository = require("../repositories/treatment.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");
const { deleteFile } = require("../middlewares/upload.middleware");

const treatmentService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await treatmentRepository.findAndCountAll({
      limit,
      offset,
      search: query.search,
      status: query.status,
    });
    return buildPaginationResult(result, page, limit);
  },

  async listActive() {
    return treatmentRepository.findAllActive();
  },

  async getById(id) {
    const treatment = await treatmentRepository.findById(id);
    if (!treatment) throw new AppError("Treatment not found", 404);
    return treatment;
  },

  async create(payload, imagePath, adminId) {
    return treatmentRepository.create({
      ...payload,
      treatment_image: imagePath,
      admin_id: adminId,
      status: payload.status || "active",
    });
  },

  async update(id, payload, imagePath) {
    const treatment = await this.getById(id);
    if (imagePath && treatment.treatment_image) deleteFile(treatment.treatment_image);

    return treatmentRepository.update(treatment, {
      ...payload,
      ...(imagePath ? { treatment_image: imagePath } : {}),
    });
  },

  async updateStatus(id, status) {
    const treatment = await this.getById(id);
    return treatmentRepository.update(treatment, { status });
  },

  async delete(id) {
    const treatment = await this.getById(id);
    if (treatment.treatment_image) deleteFile(treatment.treatment_image);
    await treatmentRepository.delete(treatment);
  },
};

module.exports = treatmentService;
