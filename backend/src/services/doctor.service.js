const doctorRepository = require("../repositories/doctor.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");
const { deleteFile } = require("../middlewares/upload.middleware");

const doctorService = {
  // Admin listing: every status, paginated + searchable.
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await doctorRepository.findAndCountAll({
      limit,
      offset,
      search: query.search,
      status: query.status,
    });
    return buildPaginationResult(result, page, limit);
  },

  // Public listing: only active doctors, used by the marketing site + appointment booking form.
  async listActive() {
    return doctorRepository.findAllActive();
  },

  async getById(id) {
    const doctor = await doctorRepository.findById(id);
    if (!doctor) throw new AppError("Doctor not found", 404);
    return doctor;
  },

  async create(payload, imagePath, adminId) {
    return doctorRepository.create({
      ...payload,
      profile_image: imagePath,
      admin_id: adminId,
      status: payload.status || "active",
    });
  },

  async update(id, payload, imagePath) {
    const doctor = await this.getById(id);

    if (imagePath && doctor.profile_image) {
      deleteFile(doctor.profile_image);
    }

    return doctorRepository.update(doctor, {
      ...payload,
      ...(imagePath ? { profile_image: imagePath } : {}),
    });
  },

  async updateStatus(id, status) {
    const doctor = await this.getById(id);
    return doctorRepository.update(doctor, { status });
  },

  async delete(id) {
    const doctor = await this.getById(id);
    if (doctor.profile_image) deleteFile(doctor.profile_image);
    await doctorRepository.delete(doctor);
  },
};

module.exports = doctorService;
