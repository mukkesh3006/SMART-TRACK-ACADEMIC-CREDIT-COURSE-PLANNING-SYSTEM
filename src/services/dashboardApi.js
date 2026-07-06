// import api from "@/services/api";
// Swap MOCK_DASHBOARD_RESPONSE below for a real call once the backend exists:
//   const { data } = await api.get("/dashboard");
//   return data;

const MOCK_DASHBOARD_RESPONSE = {
  student: {
    name: "Aditi Rao",
    department: "Computer Science",
    batch: "2023",
    currentSemester: 7,
  },

  credits: {
    completed: 94,
    current: 18, // status === "Ongoing"
    required: 160,
  },

  cgpa: 8.42,

  cgpaTrend: [
    { semester: "Sem 1", cgpa: 7.8 },
    { semester: "Sem 2", cgpa: 8.0 },
    { semester: "Sem 3", cgpa: 8.1 },
    { semester: "Sem 4", cgpa: 8.3 },
    { semester: "Sem 5", cgpa: 8.5 },
    { semester: "Sem 6", cgpa: 8.42 },
  ],

  creditsPerSemester: [
    { semester: "Sem 1", credits: 16 },
    { semester: "Sem 2", credits: 15 },
    { semester: "Sem 3", credits: 17 },
    { semester: "Sem 4", credits: 16 },
    { semester: "Sem 5", credits: 15 },
    { semester: "Sem 6", credits: 15 },
    { semester: "Sem 7", credits: 18 },
  ],

  baskets: [
    { name: "Humanities", completed: 12, required: 15 },
    { name: "Science", completed: 18, required: 20 },
    { name: "Professional", completed: 64, required: 80 },
    { name: "Open Electives", completed: 0, required: 45 },
  ],

  recentCourses: [
    { id: "c1", code: "CS402", name: "Distributed Systems", credits: 4, grade: "A", semester: "Sem 6" },
    { id: "c2", code: "CS410", name: "Machine Learning", credits: 4, grade: "A-", semester: "Sem 6" },
    { id: "c3", code: "HS301", name: "Technical Communication", credits: 2, grade: "A", semester: "Sem 6" },
    { id: "c4", code: "CS398", name: "Software Engineering Lab", credits: 3, grade: "B+", semester: "Sem 6" },
  ],

  pendingMandatoryCourses: [
    { id: "p1", code: "CS420", name: "Operating Systems II", credits: 4, basket: "Professional" },
    { id: "p2", code: "SC210", name: "Environmental Science", credits: 2, basket: "Science" },
    { id: "p3", code: "HS330", name: "Ethics in Technology", credits: 3, basket: "Humanities" },
  ],

  upcomingPlannedCourses: [
    { id: "u1", code: "CS430", name: "Cloud Computing", credits: 4, semester: "Sem 7" },
    { id: "u2", code: "CS445", name: "Compiler Design", credits: 4, semester: "Sem 7" },
    { id: "u3", code: "OE201", name: "Open Elective — Design Thinking", credits: 2, semester: "Sem 7" },
  ],
};

function simulateNetwork(payload, delay = 600) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(payload)), delay);
  });
}

export const dashboardApi = {
  /**
   * GET /api/dashboard — completed/pending/current credits, CGPA, semester
   * progress, and chart-ready series. Mocked until the backend is connected.
   */
  getDashboard: async () => {
    return simulateNetwork(MOCK_DASHBOARD_RESPONSE);
  },
};
