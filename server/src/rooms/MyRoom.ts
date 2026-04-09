import { Room, Client } from "@colyseus/core";
import { GameState } from "./schema/GameState.js";
import { PlayerSchema } from "./schema/Player.js";

// 1. Removemos o <GameState> daqui! Agora é só Room.
export class MyRoom extends Room { 
  maxClients = 2;

  // 2. No Colyseus 0.17, o estado oficial do jogo é criado direto aqui:
  state = new GameState();

  onCreate (options: any) {
    // (O this.setState que ficava aqui sumiu, não precisamos mais dele)

    this.onMessage("action", (client, message) => {
      console.log("O cliente", client.sessionId, "tentou fazer uma ação:", message);
    });
  }

  onJoin (client: Client, options: any) {
    console.log(client.sessionId, "entrou no duelo!");

    const novoJogador = new PlayerSchema("Duelista " + client.sessionId.substring(0, 4));
    this.state.players.set(client.sessionId, novoJogador);
  }

  onLeave (client: Client, code: number) {
    console.log(client.sessionId, "fugiu do duelo! Código:", code);
    this.state.players.delete(client.sessionId);
  }

  onDispose() {
    console.log("Sala", this.roomId, "fechada.");
  }
}