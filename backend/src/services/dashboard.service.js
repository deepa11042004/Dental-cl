const dashboardRepository = require("../repositories/dashboard.repository");

const dashboardService = {
  // Aggregates every count + recent-activity list the admin dashboard needs into one payload.
  async getSummary() {
    const [counts, recentAppointments, recentPatients] = await Promise.all([
      dashboardRepository.getCounts(),
      dashboardRepository.getRecentAppointments(5),
      dashboardRepository.getRecentPatients(5),
    ]);

    return {
      counts,
      recentAppointments,
      recentPatients,
    };
  },
};

module.exports = dashboardService;
