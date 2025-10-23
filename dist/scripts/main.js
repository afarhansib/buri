// scripts/main.ts
import { system as system3 } from "@minecraft/server";

// scripts/events.ts
import { world } from "@minecraft/server";

// scripts/network.ts
import { http, HttpHeader, HttpRequest, HttpRequestMethod } from "@minecraft/server-net";
var post = async (data) => {
  try {
    const req = new HttpRequest("http://localhost:6969/api");
    req.setMethod(HttpRequestMethod.Post);
    req.setHeaders([
      new HttpHeader("Content-Type", "application/json"),
      new HttpHeader("auth", "buri-token"),
      new HttpHeader("X-API-Key", "buri2025")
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

// scripts/events.ts
function registerEvents() {
  world.afterEvents.chatSend.subscribe((e) => {
    const event = {
      type: "chat",
      timestamp: Date.now(),
      playerName: e.sender.name,
      message: e.message,
      location: e.sender.location,
      dimension: e.sender.dimension.id
    };
    post(event);
  });
  world.afterEvents.playerSpawn.subscribe((e) => {
    if (e.initialSpawn) {
      const event = {
        type: "player_join",
        timestamp: Date.now(),
        playerName: e.player.name,
        location: e.player?.location,
        dimension: e.player.dimension.id
      };
      post(event);
    }
  });
  world.beforeEvents.playerLeave.subscribe((e) => {
    const event = {
      type: "player_leave",
      timestamp: Date.now(),
      playerName: e.player.name,
      location: e.player.location,
      dimension: e.player.dimension.id
    };
    post(event);
  });
  world.afterEvents.entityDie.subscribe((e) => {
    const player = e.deadEntity;
    if (player?.typeId === "minecraft:player") {
      const event = {
        type: "player_death",
        timestamp: Date.now(),
        playerName: player.nameTag,
        location: player.location,
        dimension: player.dimension.id,
        cause: e.damageSource?.cause ?? "unknown"
      };
      post(event);
    }
  });
}

// scripts/heartbeat.ts
import { world as world2, system as system2 } from "@minecraft/server";
import { HttpHeader as HttpHeader2, HttpRequest as HttpRequest2, HttpRequestMethod as HttpRequestMethod2, http as http2 } from "@minecraft/server-net";
var API_URL = "http://localhost:6969/api/heartbeat";
var lastTick = system2.currentTick;
var lastTime = Date.now();
var measuredTPS = 20;
var postHeartbeat = async (data) => {
  const req = new HttpRequest2(API_URL);
  req.setMethod(HttpRequestMethod2.Post);
  req.setHeaders([new HttpHeader2("Content-Type", "application/json"), new HttpHeader2("auth", "buri-token")]);
  req.setBody(JSON.stringify(data));
  try {
    const res = await http2.request(req);
    if (![200, 201].includes(res.status)) {
      console.warn(`Heartbeat failed (${res.status})`);
    }
  } catch (err) {
    console.warn("Heartbeat error:", err);
  }
};
function startHeartbeat() {
  system2.runInterval(() => {
    const now = Date.now();
    const tick = system2.currentTick;
    const deltaTicks = tick - lastTick;
    const deltaMs = now - lastTime;
    measuredTPS = Math.min(20, deltaTicks / deltaMs * 1e3);
    lastTick = tick;
    lastTime = now;
    const players = world2.getPlayers().map((p) => ({
      name: p.name,
      location: p.location,
      dimension: p.dimension.id,
      biome: p.dimension.getBiome(p.location)["id"]
    }));
    const heartbeat = {
      type: "heartbeat",
      timestamp: now,
      tick,
      tps: Math.round(measuredTPS * 100) / 100,
      // round to 2 decimals
      playerCount: players.length,
      players
    };
    postHeartbeat(heartbeat);
  }, 20);
  console.log("Heartbeat system started!");
}

// scripts/main.ts
system3.run(() => {
  registerEvents();
  startHeartbeat();
  console.log("Buri loaded.");
});

//# sourceMappingURL=../debug/main.js.map
