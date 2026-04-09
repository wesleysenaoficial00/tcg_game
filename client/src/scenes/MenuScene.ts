import Phaser from 'phaser';

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

    create() {
        this.cameras.main.setBackgroundColor('#282c34'); // Fundo provisório

        this.add.text(400, 300, '[MENU INICIAR (PvP / História)]', { 
            color: '#ffffff', 
            fontSize: '40px',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        this.add.text(400, 360, '(Provisório)', { 
            color: '#aaaaaa', 
            fontSize: '20px'
        }).setOrigin(0.5);
    }
}