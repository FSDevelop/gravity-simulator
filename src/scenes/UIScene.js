class UIScene extends Phaser.Scene {
  constructor() {
    super('UIScene');
  }

  init(data) {
    this.bodies = data.bodies;
  }

  create() {
    this.gText = this.add.text(10, 10, 'Gravity Constant: 0.000000', {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#000000',
      padding: { x: 12, y: 8 },
      stroke: '#00ff00',
      strokeThickness: 2
    });
    this.gText.setOrigin(0, 0);
    this.gText.setDepth(10000);

    this.helpText = this.add.text(10, 50, 'WASD: Move | Q/E: Gravity | +/-: Zoom', {
      fontSize: '16px',
      color: '#cccccc',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#000000',
      padding: { x: 12, y: 8 }
    });
    this.helpText.setOrigin(0, 0);
    this.helpText.setDepth(10000);
  }

  update() {
    if (this.bodies) {
      const gValue = this.bodies.G.toFixed(6);
      this.gText.setText(`Gravity Constant: ${gValue}`);
    }
  }
}
