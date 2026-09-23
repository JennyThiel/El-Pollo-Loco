class Coin extends MovableObject {
    y = 165;

    IMAGES = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png',
    ]

    constructor(x = Math.random() * 300) {
        super().loadImage(this.IMAGES);
        this.x = x + 150;
        this.y = y;
        this.height = 50;
        this.width = 50;
        this.animate();

    }   
}