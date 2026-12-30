import { describe, expect, it } from "vitest";
import { getErrorMessage } from "./errors";

const failed = (status, message) => ({
  isAxiosError: true,
  response: { status, data: { message } },
});

describe("getErrorMessage", () => {
  it.each([
    [failed(403, "Access denied. Insufficient permissions"), /Access denied/],
    [failed(404, "Route not found: GET /api/tasks"), /isn't available on the server/],
    [failed(500, "departments validation failed: name: Path `name` is required."), /didn't accept/],
    [failed(500, "E11000 duplicate key error collection: x"), /already exists/],
    [failed(500, "Cannot read properties of null"), /went wrong on the server/],
    [failed(502, undefined), /went wrong on the server/],
    [{ isAxiosError: true, code: "ERR_NETWORK" }, /Can't reach the server/],
    [{ isAxiosError: true, code: "ECONNABORTED" }, /too long to respond/],
    [new TypeError("x is undefined"), /Something went wrong/],
    [undefined, /Something went wrong/],
  ])("case %#", (error, expected) => {
    expect(getErrorMessage(error)).toMatch(expected);
  });
});
