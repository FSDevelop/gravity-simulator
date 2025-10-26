class MainScene extends Phaser.Scene {
  constructor() {
    super('MainScene');
  }

  create() {
    const centerX = this.cameras.main.width / 2;
    const centerY = this.cameras.main.height / 2;

    const gridSize = 50;
    this.spacetimeGrid = Graphic.createSpacetimeGrid(
      this,
      this.cameras.main.width,
      this.cameras.main.height,
      gridSize
    );
    this.gridSize = gridSize;

    this.bodies = new Bodies(this, 0.0001);

    const redBody = this.bodies.add(centerX + 100, centerY, 20, 10000, 0xff0000);
    const blueBody = this.bodies.add(centerX, centerY - 150, 15, 50, 0x0000ff);

    redBody.sprite.setVelocity(0, 0.5);

    blueBody.orbit(redBody, this.bodies.G);

    this.scene.launch('UIScene', { bodies: this.bodies });

    this.inputHandler = new Input(this, this.bodies, 5);
  }

  update() {
    this.inputHandler.update();

    this.bodies.update();

    const zoomAdjustedGridSize = this.gridSize / this.cameras.main.zoom;
    Graphic.updateSpacetimeGrid(
      this.spacetimeGrid,
      this.bodies.bodies,
      this.cameras.main,
      zoomAdjustedGridSize
    );
  }
}
