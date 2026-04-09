import { Schema, type, ArraySchema } from "@colyseus/schema";
import { CardSchema } from "./CardSchema.js";

export class PlayerSchema extends Schema {
    @type("string") name: string;
    @type("number") lifePoints: number;
    
    // O baralho, a mão e o campo do jogador
    @type([ CardSchema ]) deck = new ArraySchema<CardSchema>();
    @type([ CardSchema ]) hand = new ArraySchema<CardSchema>();
    @type([ CardSchema ]) field = new ArraySchema<CardSchema>();

    constructor(name: string) {
        super();
        this.name = name;
        this.lifePoints = 8000; // Vida padrão de Yu-Gi-Oh
    }
}