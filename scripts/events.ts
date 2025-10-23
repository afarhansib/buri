import { EntityQueryOptions, system, world } from "@minecraft/server";
import type { ChatEvent, PlayerDeathEvent, PlayerJoinEvent, PlayerLeaveEvent } from "./types";
import { post } from "./network";

export function registerEvents() {
  world.afterEvents.chatSend.subscribe((e) => {
    const event: ChatEvent = {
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
    if (e.initialSpawn) {
      const event: PlayerJoinEvent = {
        type: "player_join",
        timestamp: Date.now(),
        playerName: e.player.name,
        location: e.player?.location,
        dimension: e.player.dimension.id,
      };
      post(event);
    }
  });

  world.beforeEvents.playerLeave.subscribe((e) => {
    const event: PlayerLeaveEvent = {
      type: "player_leave",
      timestamp: Date.now(),
      playerName: e.player.name,
      location: e.player.location,
      dimension: e.player.dimension.id,
    };
    post(event);
  });

  world.afterEvents.entityDie.subscribe((e) => {
    const player = e.deadEntity;
    if (player?.typeId === "minecraft:player") {
      const event: PlayerDeathEvent = {
        type: "player_death",
        timestamp: Date.now(),
        playerName: player.nameTag,
        location: player.location,
        dimension: player.dimension.id,
        cause: e.damageSource?.cause ?? "unknown",
      };
      post(event);
    }
  });
}
