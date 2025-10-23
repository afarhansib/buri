import { world } from "@minecraft/server";
import { post } from "./network";
export function registerEvents() {
    world.afterEvents.chatSend.subscribe((e) => {
        const event = {
            type: "chat",
            timestamp: Date.now(),
            playerName: e.sender.name,
            message: e.message,
            location: e.sender.location,
            dimension: e.sender.dimension.id,
        };
        post(event);
    });
    world.afterEvents.playerSpawn.subscribe((e) => {
        var _a;
        if (e.initialSpawn) {
            const event = {
                type: "player_join",
                timestamp: Date.now(),
                playerName: e.player.name,
                location: (_a = e.player) === null || _a === void 0 ? void 0 : _a.location,
                dimension: e.player.dimension.id,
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
            dimension: e.player.dimension.id,
        };
        post(event);
    });
    world.afterEvents.entityDie.subscribe((e) => {
        var _a, _b;
        const player = e.deadEntity;
        if ((player === null || player === void 0 ? void 0 : player.typeId) === "minecraft:player") {
            const event = {
                type: "player_death",
                timestamp: Date.now(),
                playerName: player.nameTag,
                location: player.location,
                dimension: player.dimension.id,
                cause: (_b = (_a = e.damageSource) === null || _a === void 0 ? void 0 : _a.cause) !== null && _b !== void 0 ? _b : "unknown",
            };
            post(event);
        }
    });
}
//# sourceMappingURL=events.js.map