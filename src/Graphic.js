class Graphic {
  static createCircleTexture(scene, radius, color) {
    const textureKey = `circle_${Math.random()}`;
    const size = radius * 2;

    const canvas = scene.textures.createCanvas(textureKey, size, size);
    const ctx = canvas.context;

    const r = (color >> 16) & 0xFF;
    const g = (color >> 8) & 0xFF;
    const b = color & 0xFF;

    const gradient = ctx.createRadialGradient(
      radius * 0.6, radius * 0.6, radius * 0.1,
      radius, radius, radius
    );

    gradient.addColorStop(0, `rgba(${Math.min(r + 100, 255)}, ${Math.min(g + 100, 255)}, ${Math.min(b + 100, 255)}, 1)`);
    gradient.addColorStop(0.3, `rgba(${Math.min(r + 50, 255)}, ${Math.min(g + 50, 255)}, ${Math.min(b + 50, 255)}, 1)`);
    gradient.addColorStop(0.7, `rgba(${r}, ${g}, ${b}, 1)`);
    gradient.addColorStop(1, `rgba(${Math.max(r - 80, 0)}, ${Math.max(g - 80, 0)}, ${Math.max(b - 80, 0)}, 1)`);

    ctx.beginPath();
    ctx.arc(radius, radius, radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    const rimGradient = ctx.createRadialGradient(
      radius * 1.3, radius * 1.3, 0,
      radius * 1.3, radius * 1.3, radius * 0.3
    );
    rimGradient.addColorStop(0, `rgba(${Math.min(r + 80, 255)}, ${Math.min(g + 80, 255)}, ${Math.min(b + 80, 255)}, 0.3)`);
    rimGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

    ctx.beginPath();
    ctx.arc(radius, radius, radius, 0, Math.PI * 2);
    ctx.fillStyle = rimGradient;
    ctx.fill();

    canvas.refresh();
    return textureKey;
  }

  static createSpacetimeShadow(scene, radius, mass) {
    const textureKey = `shadow_${Math.random()}`;

    const shadowScale = Math.log10(mass + 10) * 10;
    const shadowRadius = radius * (2.5 + shadowScale);
    const size = shadowRadius * 2;

    const canvas = scene.textures.createCanvas(textureKey, size, size);
    const ctx = canvas.context;

    ctx.clearRect(0, 0, size, size);

    const centerX = size / 2;
    const centerY = size / 2;
    const gradient = ctx.createRadialGradient(
      centerX, centerY, 0,
      centerX, centerY, shadowRadius
    );

    const maxOpacity = Math.min(0.7, 0.2 + mass / 20000);

    gradient.addColorStop(0, `rgba(0, 0, 0, ${maxOpacity})`);
    gradient.addColorStop(0.2, `rgba(0, 0, 0, ${maxOpacity * 0.8})`);
    gradient.addColorStop(0.35, `rgba(0, 0, 0, ${maxOpacity * 0.6})`);
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${maxOpacity * 0.45})`);
    gradient.addColorStop(0.65, `rgba(0, 0, 0, ${maxOpacity * 0.3})`);
    gradient.addColorStop(0.8, `rgba(0, 0, 0, ${maxOpacity * 0.15})`);
    gradient.addColorStop(0.92, `rgba(0, 0, 0, ${maxOpacity * 0.05})`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.beginPath();
    ctx.arc(centerX, centerY, shadowRadius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();

    canvas.refresh();
    return textureKey;
  }

  static createSpacetimeGrid(scene, width, height, gridSize = 50) {
    const graphics = scene.add.graphics();
    graphics.lineStyle(1, 0x4a90e2, 0.3);

    for (let x = 0; x <= width; x += gridSize) {
      graphics.lineBetween(x, 0, x, height);
    }

    for (let y = 0; y <= height; y += gridSize) {
      graphics.lineBetween(0, y, width, y);
    }

    graphics.setDepth(-2);
    return graphics;
  }

  static updateSpacetimeGrid(graphics, bodies, camera, gridSize = 50) {
    graphics.clear();
    graphics.lineStyle(1, 0x4a90e2, 0.3);

    const padding = gridSize * 2;
    const startX = camera.scrollX - padding;
    const startY = camera.scrollY - padding;
    const endX = camera.scrollX + camera.width + padding;
    const endY = camera.scrollY + camera.height + padding;

    const gridStartX = Math.floor(startX / gridSize) * gridSize;
    const gridStartY = Math.floor(startY / gridSize) * gridSize;

    const cols = Math.ceil((endX - gridStartX) / gridSize) + 1;
    const rows = Math.ceil((endY - gridStartY) / gridSize) + 1;

    for (let i = 0; i < cols; i++) {
      const x = gridStartX + i * gridSize;
      graphics.beginPath();

      for (let j = 0; j < rows; j++) {
        const y = gridStartY + j * gridSize;
        const warped = this.warpPoint(x, y, bodies);

        if (j === 0) {
          graphics.moveTo(warped.x, warped.y);
        } else {
          graphics.lineTo(warped.x, warped.y);
        }
      }

      graphics.strokePath();
    }

    for (let j = 0; j < rows; j++) {
      const y = gridStartY + j * gridSize;
      graphics.beginPath();

      for (let i = 0; i < cols; i++) {
        const x = gridStartX + i * gridSize;
        const warped = this.warpPoint(x, y, bodies);

        if (i === 0) {
          graphics.moveTo(warped.x, warped.y);
        } else {
          graphics.lineTo(warped.x, warped.y);
        }
      }

      graphics.strokePath();
    }
  }

  static warpPoint(x, y, bodies) {
    let offsetX = 0;
    let offsetY = 0;

    bodies.forEach(body => {
      const dx = x - body.x;
      const dy = y - body.y;
      const distSq = dx * dx + dy * dy;
      const dist = Math.sqrt(distSq);

      if (dist > 0) {
        const warpStrength = (body.mass * 0.3) / (distSq * 0.008 + 50);
        const bodyOffsetX = -(dx / dist) * warpStrength;
        const bodyOffsetY = -(dy / dist) * warpStrength;
        offsetX += bodyOffsetX;
        offsetY += bodyOffsetY;
      }
    });

    const MAX_OFFSET = 20;
    const totalOffset = Math.sqrt(offsetX * offsetX + offsetY * offsetY);

    if (totalOffset > MAX_OFFSET) {
      const scale = MAX_OFFSET / totalOffset;
      offsetX *= scale;
      offsetY *= scale;
    }

    return { x: x + offsetX, y: y + offsetY };
  }
}
