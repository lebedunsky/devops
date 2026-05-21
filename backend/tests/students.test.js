const request = require("supertest");
const app = require("../app");

let token;

beforeAll(async () => {
  const res = await request(app)
    .post("/api/login")
    .send({
      login: "admin",
      password: "1234"
    });

  token = res.body.token;
});

describe("Students API", () => {
  test("should get students", async () => {
    const res = await request(app)
      .get("/api/students")
      .set("Authorization", `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.students).toBeDefined();
  });

  test("should create student", async () => {
    const res = await request(app)
      .post("/api/students")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Test Student"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.student.name).toBe("Test Student");
  });
});