import { Vector3 } from "@minecraft/server";

export type BaseEvent = {
  type: string;
  timestamp: number;
  playerName?: string;
  location?: Vector3;
  dimension?: string;
};

export interface ChatEvent extends BaseEvent {
  type: "chat";
  message: string;
}

export interface PlayerJoinEvent extends BaseEvent {
  type: "player_join";
}

export interface PlayerLeaveEvent extends BaseEvent {
  type: "player_leave";
}

export interface PlayerDeathEvent extends BaseEvent {
  type: "player_death";
  cause: string;
}

export type GameEvent = ChatEvent | PlayerJoinEvent | PlayerLeaveEvent | PlayerDeathEvent;
