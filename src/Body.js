class Body {
  constructor(scene, x, y, radius, mass, color = 0xffffff) {
    this.mass = mass;

    const shadowKey = Graphic.createSpacetimeShadow(scene, radius, mass);
    this.shadow = scene.add.image(x, y, shadowKey);
    this.shadow.setOrigin(0.5, 0.5);
    this.shadow.setDepth(-1);
    this.shadow.setAlpha(0.9);
    this.shadowOffset = radius * 0.3;

    const textureKey = Graphic.createCircleTexture(scene, radius, color);

    this.sprite = scene.matter.add.sprite(x, y, textureKey, null, {
      shape: { type: 'circle', radius: radius },
      frictionAir: 0,
      friction: 0,
      frictionStatic: 0,
      render: {
        sprite: {
          xOffset: 0,
          yOffset: 0
        }
      }
    });

    this.sprite.setMass(mass);
    this.sprite.setDepth(0);

    this.isDragging = false;
    this.dragHistory = [];
    this.maxHistoryLength = 5;

    this.sprite.setInteractive();
    scene.input.setDraggable(this.sprite);

    this.sprite.on('dragstart', () => {
      this.isDragging = true;
      this.dragHistory = [];
      this.sprite.setVelocity(0, 0);
    });

    this.sprite.on('drag', (pointer, dragX, dragY) => {
      scene.matter.body.setPosition(this.sprite.body, { x: dragX, y: dragY });

      this.dragHistory.push({
        x: dragX,
        y: dragY,
        time: pointer.time
      });

      if (this.dragHistory.length > this.maxHistoryLength) {
        this.dragHistory.shift();
      }

      this.updateShadow();
    });

    this.sprite.on('dragend', (pointer) => {
      this.isDragging = false;

      if (this.dragHistory.length >= 2) {
        const recent = this.dragHistory[this.dragHistory.length - 1];
        const previous = this.dragHistory[0];

        const dx = recent.x - previous.x;
        const dy = recent.y - previous.y;
        const dt = (recent.time - previous.time) / 1000;

        if (dt > 0) {
          const velocityX = dx / dt;
          const velocityY = dy / dt;
          const velocityScale = 0.01;
          this.sprite.setVelocity(velocityX * velocityScale, velocityY * velocityScale);
        }
      }

      this.dragHistory = [];
    });
  }

  orbit(otherBody, G) {
    const dx = otherBody.x - this.x;
    const dy = otherBody.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 0) {
      const angleToOther = Math.atan2(dy, dx);
      const orbitAngle = angleToOther + Math.PI / 2;
      const orbitalSpeed = Math.sqrt((G * otherBody.body.mass) / (distance / 650));

      const targetVx = otherBody.body.velocity.x;
      const targetVy = otherBody.body.velocity.y;

      const orbitalVx = Math.cos(orbitAngle) * orbitalSpeed;
      const orbitalVy = Math.sin(orbitAngle) * orbitalSpeed;

      const finalVx = targetVx + orbitalVx;
      const finalVy = targetVy + orbitalVy;

      this.sprite.setVelocity(finalVx, finalVy);
    }
  }

  updateShadow() {
    this.shadow.setPosition(this.sprite.x, this.sprite.y + this.shadowOffset);
  }

  get body() {
    return this.sprite.body;
  }

  get x() {
    return this.sprite.x;
  }

  get y() {
    return this.sprite.y;
  }
}
