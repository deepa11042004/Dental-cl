const { Testimonial } = require("../models");

const testimonialRepository = {
  findAndCountAll({ limit, offset }) {
    return Testimonial.findAndCountAll({ limit, offset, order: [["created_at", "DESC"]] });
  },

  findAllPublic() {
    return Testimonial.findAll({ order: [["created_at", "DESC"]] });
  },

  findById(id) {
    return Testimonial.findByPk(id);
  },

  create(payload) {
    return Testimonial.create(payload);
  },

  update(testimonial, payload) {
    return testimonial.update(payload);
  },

  delete(testimonial) {
    return testimonial.destroy();
  },
};

module.exports = testimonialRepository;
