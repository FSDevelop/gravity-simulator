const config = {
  type: Phaser.WEBGL,
  width: 1280,
  height: 720,
  backgroundColor: '#1a1a2e',
  scene: [MainScene, UIScene],
  physics: {
    default: 'matter',
    matter: {
      gravity: { y: 0 },
      debug: false,
      enableSleeping: false
    }
  },
  render: {
    antialias: true,
    pixelArt: false,
    roundPixels: false
  },
  scale: {
    mode: Phaser.Scale.NONE,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

new Phaser.Game(config);
