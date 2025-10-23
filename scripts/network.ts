import { http, HttpHeader, HttpRequest, HttpRequestMethod } from "@minecraft/server-net";
import { GameEvent } from "./types";

export const post = async (data: GameEvent) => {
  try {
    const req = new HttpRequest("http://localhost:6969/api");
    req.setMethod(HttpRequestMethod.Post);
    req.setHeaders([
      new HttpHeader("Content-Type", "application/json"),
      new HttpHeader("auth", "buri-token"),
      new HttpHeader("X-API-Key", "buri2025"),
    ]);
    req.setBody(JSON.stringify(data));

    const res = await http.request(req);

    if ([200, 201].includes(res.status)) {
      console.log("Event sent:", data.type);
    } else {
      console.error("Error sending", data.type, "Status:", res.status);
      console.error(JSON.stringify(res.body));
    }
  } catch (err) {
    console.error("HTTP request failed:", err);
  }
};
