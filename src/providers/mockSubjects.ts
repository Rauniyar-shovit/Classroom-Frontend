export interface Subject {
  id: string;
  code: string;
  name: string;
  department: string;
  createdAt: string;
  description: string;
}

export const mockSubjects: Subject[] = [
  {
    id: "subj-1",
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    createdAt: new Date("2024-08-21T09:00:00.000Z").toISOString(),
    description:
      "Fundamental programming concepts, algorithms, and problem-solving using Python.",
  },
  {
    id: "subj-2",
    code: "MATH210",
    name: "Linear Algebra and Applications",
    department: "Mathematics",
    createdAt: new Date("2023-09-02T10:30:00.000Z").toISOString(),
    description:
      "Matrix theory, vector spaces, and applications to engineering and data science.",
  },
  {
    id: "subj-3",
    code: "HIST150",
    name: "World History: Foundations to 1500",
    department: "History",
    createdAt: new Date("2022-01-15T14:45:00.000Z").toISOString(),
    description:
      "A survey of major civilizations and historical developments from antiquity through 1500 CE.",
  },
];

export default mockSubjects;
