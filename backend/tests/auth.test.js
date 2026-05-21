const request = require("supertest");
const app = require("../app");

describe("Auth API", () => {
  test("should fail login with wrong credentials", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({
        login: "wrong",
        password: "wrong"
      });

    expect(res.statusCode).toBe(401);
    expect(res.body.error).toBe("Invalid credentials");
  });

  test("should login with correct credentials", async () => {
    const res = await request(app)
      .post("/api/login")
      .send({
        login: "admin",
        password: "1234"
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });
});