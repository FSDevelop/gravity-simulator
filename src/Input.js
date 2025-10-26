class Input {
  constructor(scene, bodies, cameraSpeed = 5) {
    this.scene = scene;
    this.bodies = bodies;
    this.cameraSpeed = cameraSpeed;
    this.gChangeRate = 0.0001;
    this.zoomRate = 0.02;

    this.cursors = scene.input.keyboard.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      q: Phaser.Input.Keyboard.KeyCodes.Q,
      e: Phaser.Input.Keyboard.KeyCodes.E,
      plus: Phaser.Input.Keyboard.KeyCodes.PLUS,
      minus: Phaser.Input.Keyboard.KeyCodes.MINUS
    });
  }

  update() {
    if (this.cursors.w.isDown) {
      this.scene.cameras.main.scrollY -= this.cameraSpeed;
    }
    if (this.cursors.s.isDown) {
      this.scene.cameras.main.scrollY += this.cameraSpeed;
    }
    if (this.cursors.a.isDown) {
      this.scene.cameras.main.scrollX -= this.cameraSpeed;
    }
    if (this.cursors.d.isDown) {
      this.scene.cameras.main.scrollX += this.cameraSpeed;
    }

    if (this.cursors.plus.isDown) {
      const newZoom = this.scene.cameras.main.zoom + this.zoomRate;
      this.scene.cameras.main.setZoom(Math.min(newZoom, 5));
    }
    if (this.cursors.minus.isDown) {
      const newZoom = this.scene.cameras.main.zoom - this.zoomRate;
      this.scene.cameras.main.setZoom(Math.max(newZoom, 0.1));
    }

    if (this.cursors.q.isDown) {
      this.bodies.G = Math.max(0, this.bodies.G - this.gChangeRate);
    }
    if (this.cursors.e.isDown) {
      this.bodies.G += this.gChangeRate;
    }
  }
}
