import { Subject } from "@/types";

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Covers foundational programming concepts, algorithms, and problem-solving techniques.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    code: "MATH201",
    name: "Linear Algebra",
    department: "Mathematics",
    description:
      "Introduces vectors, matrices, and linear transformations for scientific and engineering applications.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    code: "BIO150",
    name: "General Biology",
    department: "Biological Sciences",
    description:
      "Explores core principles of cell biology, genetics, evolution, and ecology.",
    createdAt: new Date().toISOString(),
  },
];
