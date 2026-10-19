class Coin extends MovableObject {
    y = 180;

    IMAGES = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png',
    ]

    constructor(x, y = Math.random() * 300) {
        super().loadImage(this.IMAGES[0]);
        this.loadImages(this.IMAGES);
        this.x = x + 150;
        this.y = y;
        this.height = 50;
        this.width = 50;
        this.offset = { top: 10, left: 10, right: 10, bottom: 10 };
        this.animate();

    }

    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES);
        }, 300);
    }
}