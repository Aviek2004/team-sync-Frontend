import { expect, it } from "vitest";
import reducer, { addEmployee } from "./authSlice";
import { currentLoggedEmployee, loginEmployee } from "./authAction";

const initial = reducer(undefined, { type: "init" });

it("starts by checking the session, so guards wait before redirecting", () => {
  expect(initial.isLoading).toBe(true);
});

it("never stores the password hash or refresh token", () => {
  let employee = { _id: "1", name: "A", password: "$2b$10$x", refreshToken: "t" };

  for (let action of [
    addEmployee(employee),
    loginEmployee.fulfilled(employee, "id", {}),
    currentLoggedEmployee.fulfilled(employee, "id"),
  ]) {
    expect(reducer(initial, action).employee).toEqual({ _id: "1", name: "A" });
  }
});

it("does not show the full page loader while signing in", () => {
  let ready = { ...initial, isLoading: false };
  let state = reducer(ready, loginEmployee.pending("id", {}));
  expect(state).toMatchObject({ isLoading: false, isSubmitting: true });
});
