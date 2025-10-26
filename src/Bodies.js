class Bodies {
  constructor(scene, G = 0.001) {
    this.scene = scene;
    this.G = G;
    this.bodies = [];
  }

  add(x, y, radius, mass, color) {
    const body = new Body(this.scene, x, y, radius, mass, color);
    this.bodies.push(body);
    return body;
  }

  update() {
    for (let i = 0; i < this.bodies.length; i++) {
      for (let j = i + 1; j < this.bodies.length; j++) {
        if (!this.bodies[i].isDragging && !this.bodies[j].isDragging) {
          Physics.applyGravityBetween(this.scene, this.bodies[i], this.bodies[j], this.G);
        }
      }
    }

    for (let i = 0; i < this.bodies.length; i++) {
      this.bodies[i].updateShadow();
    }
  }
}
