class Physics {
  static applyGravityBetween(scene, body1, body2, G) {
    const dx = body2.x - body1.x;
    const dy = body2.y - body1.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 0) {
      const forceMagnitude = (G * body1.body.mass * body2.body.mass) / (distance * distance);

      const fx = (dx / distance) * forceMagnitude;
      const fy = (dy / distance) * forceMagnitude;

      scene.matter.body.applyForce(body1.body,
        { x: body1.x, y: body1.y },
        { x: fx, y: fy }
      );

      scene.matter.body.applyForce(body2.body,
        { x: body2.x, y: body2.y },
        { x: -fx, y: -fy }
      );
    }
  }
}
