const users = [
  { id: "1", name: "Sizzad Hosen", email: "sizzad@example.com", age: 22, role: "Developer" },
  { id: "2", name: "Rahim Uddin", email: "rahim@example.com", age: 25, role: "Designer" },
  { id: "3", name: "Karim Ahmed", email: "karim@example.com", age: 28, role: "Manager" }
];

const posts = [
  { id: "1", title: "GraphQL Basics", userId: "1" },
  { id: "2", title: "Apollo Server with Node.js", userId: "1" },
  { id: "3", title: "Next.js + GraphQL", userId: "2" }
];

export const db = { users, posts };
