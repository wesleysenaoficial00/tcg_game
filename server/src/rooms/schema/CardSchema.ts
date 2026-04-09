import { Schema, type } from "@colyseus/schema";

export class CardSchema extends Schema {
    @type("string") id: string; // O código único da carta (ex: "dragao_branco")
    @type("string") name: string;
    @type("number") attack: number;
    @type("number") defense: number;
    @type("string") type: string; // "monster", "spell", "trap"
    @type("string") position: string; // "hand", "field", "graveyard"

    constructor(id: string, name: string, attack: number, defense: number, type: string) {
        super();
        this.id = id;
        this.name = name;
        this.attack = attack;
        this.defense = defense;
        this.type = type;
        this.position = "deck"; // Toda carta nasce no deck
    }
}