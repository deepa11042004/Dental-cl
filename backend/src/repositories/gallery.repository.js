const { Gallery, Treatment } = require("../models");

const galleryRepository = {
  findAndCountAll({ limit, offset, treatmentId }) {
    const where = {};
    if (treatmentId) where.treatment_id = treatmentId;

    return Gallery.findAndCountAll({
      where,
      include: [{ model: Treatment, attributes: ["id", "treatment_name", "duration"] }],
      limit,
      offset,
      order: [["created_at", "DESC"]],
      distinct: true,
    });
  },

  findAllPublic() {
    return Gallery.findAll({
      include: [{ model: Treatment, attributes: ["id", "treatment_name", "duration"] }],
      order: [["created_at", "DESC"]],
    });
  },

  findById(id) {
    return Gallery.findByPk(id, { include: [{ model: Treatment, attributes: ["id", "treatment_name"] }] });
  },

  create(payload) {
    return Gallery.create(payload);
  },

  update(gallery, payload) {
    return gallery.update(payload);
  },

  delete(gallery) {
    return gallery.destroy();
  },
};

module.exports = galleryRepository;
