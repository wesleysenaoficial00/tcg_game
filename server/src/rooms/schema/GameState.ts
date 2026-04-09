import { Schema, type, MapSchema } from "@colyseus/schema";
import { PlayerSchema } from "./Player.js"; // Tem que ser .js aqui dentro das aspas!

export class GameState extends Schema {
    @type({ map: PlayerSchema }) players = new MapSchema<PlayerSchema>();
    @type("string") currentTurn: string = "";
    @type("number") turnCount: number = 1;
}