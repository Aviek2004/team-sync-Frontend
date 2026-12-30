import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AxiosError } from "axios";
import { axiosInstance, onSessionExpired } from "./axiosInstance";

const REFRESH = "/auth/get-accessToken";
let calls;
let respond;
let expired;

// stands in for the server: respond(url, callNumber) returns [status, message]
beforeEach(() => {
  calls = [];
  expired = vi.fn();
  onSessionExpired(expired);

  axiosInstance.defaults.adapter = async (config) => {
    calls.push(config.url);
    await new Promise((resolve) => setTimeout(resolve, 5));
    let count = calls.filter((url) => url === config.url).length;
    let [status, message] = respond(config.url, count);

    if (!status) throw new AxiosError("Network Error", "ERR_NETWORK", config);
    let response = { status, data: { message }, config, headers: {} };
    if (status >= 400) {
      throw new AxiosError("failed", "ERR", config, null, response);
    }
    return response;
  };
});

afterEach(() => onSessionExpired(() => {}));

describe("expired access token", () => {
  it("refreshes once for several requests and repeats them", async () => {
    let refreshed = false;
    respond = (url) => {
      if (url === REFRESH) refreshed = true;
      return refreshed ? [200, "ok"] : [401, "Invalid access token"];
    };

    let results = await Promise.all([
      axiosInstance.get("/a"),
      axiosInstance.get("/b"),
      axiosInstance.get("/c"),
    ]);

    expect(results.map((result) => result.status)).toEqual([200, 200, 200]);
    expect(calls.filter((url) => url === REFRESH)).toHaveLength(1);
    expect(expired).not.toHaveBeenCalled();
  });

  it.each([
    [400, "refreshToken not found"],
    [500, "jwt expired"],
  ])("ends the session when refreshing answers %i %s", async (...answer) => {
    respond = (url) => (url === REFRESH ? answer : [401, "Invalid access token"]);

    await expect(axiosInstance.get("/a")).rejects.toMatchObject({
      response: { status: 401 },
    });
    expect(expired).toHaveBeenCalledTimes(1);
  });

  it.each([[[0]], [[503, "Service Unavailable"]]])(
    "keeps the session when the server is down (%j)",
    async (answer) => {
      respond = (url) => (url === REFRESH ? answer : [401, "Invalid access token"]);

      await expect(axiosInstance.get("/a")).rejects.toBeTruthy();
      expect(expired).not.toHaveBeenCalled();
    },
  );

  it("does not loop when the repeated request is refused again", async () => {
    respond = (url) => (url === REFRESH ? [200, "ok"] : [401, "Invalid access token"]);

    await expect(axiosInstance.get("/a")).rejects.toBeTruthy();
    expect(calls).toEqual(["/a", REFRESH, "/a"]);
    expect(expired).toHaveBeenCalledTimes(1);
  });

  it("does not refresh after a failed login", async () => {
    respond = () => [401, "Invalid credentials"];

    await expect(axiosInstance.post("/auth/login")).rejects.toBeTruthy();
    expect(calls).toEqual(["/auth/login"]);
  });
});
