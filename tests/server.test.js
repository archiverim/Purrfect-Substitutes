import test from "node:test";
import assert from "node:assert";
import request from "supertest";
import app from "../server.js";

test("POST /ask without a question returns 400", async () => {
  const res = await request(app).post("/ask").send({});
  assert.equal(res.status, 400);
  assert.equal(res.body.error, "Question is required");
});

test("GET /history returns an array", async () => {
  const res = await request(app).get("/history");
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(res.body.history));
});
