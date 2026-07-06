// import api from "@/services/api";
// Swap MOCK_BASKETS below for a real call once the backend exists:
//   const { data } = await api.get("/baskets");
//   return data;

const MOCK_BASKETS = [
  {
    name: "Core",
    required: 40,
    completed: 36,
    completedCourses: [
      { id: "c1", code: "CORE101", name: "Programming Fundamentals", credits: 4, grade: "A", semester: "Sem 1" },
      { id: "c2", code: "CORE102", name: "Data Structures", credits: 4, grade: "A", semester: "Sem 2" },
      { id: "c3", code: "CORE103", name: "Algorithms", credits: 4, grade: "A-", semester: "Sem 3" },
      { id: "c4", code: "CORE104", name: "Computer Architecture", credits: 4, grade: "B+", semester: "Sem 3" },
      { id: "c5", code: "CORE105", name: "Operating Systems", credits: 4, grade: "A", semester: "Sem 4" },
      { id: "c6", code: "CORE106", name: "Database Systems", credits: 4, grade: "A-", semester: "Sem 4" },
      { id: "c7", code: "CORE107", name: "Computer Networks", credits: 4, grade: "B+", semester: "Sem 5" },
      { id: "c8", code: "CORE108", name: "Software Engineering", credits: 4, grade: "A", semester: "Sem 5" },
      { id: "c9", code: "CORE109", name: "Theory of Computation", credits: 4, grade: "A-", semester: "Sem 6" },
    ],
    pendingCourses: [
      { id: "cp1", code: "CORE110", name: "Distributed Systems", credits: 4 },
    ],
  },
  {
    name: "Department Elective",
    required: 30,
    completed: 22,
    completedCourses: [
      { id: "d1", code: "DE201", name: "Machine Learning", credits: 4, grade: "A", semester: "Sem 5" },
      { id: "d2", code: "DE202", name: "Cloud Computing", credits: 4, grade: "A-", semester: "Sem 5" },
      { id: "d3", code: "DE203", name: "Cyber Security", credits: 4, grade: "B+", semester: "Sem 6" },
      { id: "d4", code: "DE204", name: "Mobile App Development", credits: 4, grade: "A", semester: "Sem 6" },
      { id: "d5", code: "DE205", name: "Data Visualization", credits: 4, grade: "A-", semester: "Sem 6" },
      { id: "d6", code: "DE206", name: "Seminar Elective", credits: 2, grade: "A", semester: "Sem 6" },
    ],
    pendingCourses: [
      { id: "dp1", code: "DE301", name: "Blockchain Technology", credits: 4 },
      { id: "dp2", code: "DE302", name: "Natural Language Processing", credits: 4 },
    ],
  },
  {
    name: "Open Elective",
    required: 15,
    completed: 6,
    completedCourses: [
      { id: "o1", code: "OE101", name: "Design Thinking", credits: 3, grade: "A", semester: "Sem 3" },
      { id: "o2", code: "OE102", name: "Entrepreneurship", credits: 3, grade: "A-", semester: "Sem 4" },
    ],
    pendingCourses: [
      { id: "op1", code: "OE201", name: "Digital Marketing", credits: 3 },
      { id: "op2", code: "OE202", name: "Photography", credits: 3 },
      { id: "op3", code: "OE203", name: "Public Policy", credits: 3 },
    ],
  },
  {
    name: "Humanities",
    required: 15,
    completed: 12,
    completedCourses: [
      { id: "h1", code: "HS201", name: "Introduction to Sociology", credits: 3, grade: "A", semester: "Sem 2" },
      { id: "h2", code: "HS210", name: "History of Technology", credits: 3, grade: "A-", semester: "Sem 3" },
      { id: "h3", code: "HS215", name: "Public Speaking", credits: 3, grade: "B+", semester: "Sem 4" },
      { id: "h4", code: "HS220", name: "Professional Communication", credits: 3, grade: "A", semester: "Sem 5" },
    ],
    pendingCourses: [
      { id: "hp1", code: "HS330", name: "Ethics in Technology", credits: 3 },
    ],
  },
  {
    name: "Science",
    required: 20,
    completed: 18,
    completedCourses: [
      { id: "s1", code: "SC101", name: "Physics for Engineers", credits: 4, grade: "A", semester: "Sem 1" },
      { id: "s2", code: "SC110", name: "Chemistry Fundamentals", credits: 4, grade: "A-", semester: "Sem 1" },
      { id: "s3", code: "SC120", name: "Biology for Engineers", credits: 4, grade: "B+", semester: "Sem 2" },
      { id: "s4", code: "SC130", name: "Applied Mathematics", credits: 3, grade: "A", semester: "Sem 2" },
      { id: "s5", code: "SC140", name: "Statistics", credits: 3, grade: "A-", semester: "Sem 3" },
    ],
    pendingCourses: [
      { id: "sp1", code: "SC210", name: "Environmental Science", credits: 2 },
    ],
  },
  {
    name: "Minor",
    required: 20,
    completed: 0,
    completedCourses: [],
    pendingCourses: [],
  },
];

function simulateNetwork(payload, delay = 500) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(payload)), delay);
  });
}

export const basketApi = {
  /**
   * GET /api/baskets (equivalent) — basket-wise completed/pending courses
   * and remaining credits. Mocked until the backend is connected.
   */
  getBaskets: async () => {
    return simulateNetwork(MOCK_BASKETS);
  },
};
