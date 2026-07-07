const contactInquiryRepository = require("../repositories/contactInquiry.repository");
const AppError = require("../utils/AppError");
const { getPagination, buildPaginationResult } = require("../utils/pagination");

const contactInquiryService = {
  async list(query) {
    const { page, limit, offset } = getPagination(query);
    const result = await contactInquiryRepository.findAndCountAll({
      limit,
      offset,
      search: query.search,
      status: query.status,
    });
    return buildPaginationResult(result, page, limit);
  },

  async getById(id) {
    const inquiry = await contactInquiryRepository.findById(id);
    if (!inquiry) throw new AppError("Inquiry not found", 404);
    return inquiry;
  },

  async create(payload, adminId) {
    return contactInquiryRepository.create({
      ...payload,
      inquiry_status: payload.inquiry_status || "new",
      admin_id: adminId || null,
    });
  },

  async updateStatus(id, status) {
    const inquiry = await this.getById(id);
    return contactInquiryRepository.update(inquiry, { inquiry_status: status });
  },

  async delete(id) {
    const inquiry = await this.getById(id);
    await contactInquiryRepository.delete(inquiry);
  },
};

module.exports = contactInquiryService;
