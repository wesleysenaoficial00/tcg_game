import Phaser from 'phaser';

export default class LoadingScene extends Phaser.Scene {
    constructor() {
        super('LoadingScene');
    }

    preload() {
        // Como a imagem está em public/assets, o caminho começa direto em 'assets/'
        this.load.image('fundoLoading', 'assets/tela_carregamento.png');
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000');
        this.add.image(400, 300, 'fundoLoading');

        // Removido o "const tituloTexto =" pois não vamos alterá-lo depois
        this.add.text(400, 100, '[Título do Jogo TCG]', { 
            color: '#ffffff', 
            fontSize: '40px',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        const barraBase = this.add.graphics();
        barraBase.fillStyle(0x333333, 1);
        barraBase.fillRect(150, 500, 500, 30);

        const barraProgresso = this.add.graphics();

        const statusTexto = this.add.text(400, 560, 'Carregando Duelo...', { 
            color: '#ffffff', 
            fontSize: '18px'
        }).setOrigin(0.5);

        const tempoTotalSimulado = 3000;
        let progressoSimulado = 0;

        // Removido o "const timerProgresso =" 
        this.time.addEvent({
            delay: 30, 
            repeat: (tempoTotalSimulado / 30) - 1,
            callback: () => {
                progressoSimulado += (30 / tempoTotalSimulado);
                
                barraProgresso.clear();
                barraProgresso.fillStyle(0xd4af37, 1);
                barraProgresso.fillRect(150, 500, 500 * progressoSimulado, 30);

                const porcentagem = Math.round(progressoSimulado * 100);
                
                if (porcentagem > 85) statusTexto.setText(`Conectando... ${porcentagem}%`);
                else if (porcentagem > 60) statusTexto.setText(`Lendo Modo História... ${porcentagem}%`);
                else if (porcentagem > 30) statusTexto.setText(`Lendo Deck de Cartas... ${porcentagem}%`);
                else statusTexto.setText(`Carregando Duelo... ${porcentagem}%`);
            }
        });

        this.time.delayedCall(tempoTotalSimulado + 500, () => {
            this.scene.start('MenuScene');
        });
    }
}