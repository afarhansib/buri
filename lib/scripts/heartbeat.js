// scripts/heartbeat.ts
import { world, system } from "@minecraft/server";
import { HttpHeader, HttpRequest, HttpRequestMethod, http } from "@minecraft/server-net";
const API_URL = "http://localhost:6969/api/heartbeat";
// 🕒 Internal tracking
let lastTick = system.currentTick;
let lastTime = Date.now();
let measuredTPS = 20;
const postHeartbeat = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const req = new HttpRequest(API_URL);
    req.setMethod(HttpRequestMethod.Post);
    req.setHeaders([new HttpHeader("Content-Type", "application/json"), new HttpHeader("auth", "buri-token")]);
    req.setBody(JSON.stringify(data));
    try {
        const res = yield http.request(req);
        if (![200, 201].includes(res.status)) {
            console.warn(`Heartbeat failed (${res.status})`);
        }
    }
    catch (err) {
        console.warn("Heartbeat error:", err);
    }
});
export function startHeartbeat() {
    // 🫀 Send every 20 ticks (~1s)
    system.runInterval(() => {
        const now = Date.now();
        const tick = system.currentTick;
        // measure TPS based on how many ticks passed in real time
        const deltaTicks = tick - lastTick;
        const deltaMs = now - lastTime;
        measuredTPS = Math.min(20, (deltaTicks / deltaMs) * 1000); // max 20
        lastTick = tick;
        lastTime = now;
        const players = world.getPlayers().map((p) => ({
            name: p.name,
            location: p.location,
            dimension: p.dimension.id,
            biome: p.dimension.getBiome(p.location)["id"],
        }));
        const heartbeat = {
            type: "heartbeat",
            timestamp: now,
            tick,
            tps: Math.round(measuredTPS * 100) / 100, // round to 2 decimals
            playerCount: players.length,
            players,
        };
        postHeartbeat(heartbeat);
    }, 20);
    console.log("Heartbeat system started!");
}
//# sourceMappingURL=heartbeat.js.map