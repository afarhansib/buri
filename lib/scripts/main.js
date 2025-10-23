import { system } from "@minecraft/server";
import { registerEvents } from "./events";
import { startHeartbeat } from "./heartbeat";
system.run(() => {
    registerEvents();
    startHeartbeat();
    console.log("Buri loaded.");
});
//# sourceMappingURL=main.js.map