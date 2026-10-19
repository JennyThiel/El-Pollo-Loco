class Coin extends Object {
    y = 165;


    constructor(x, y) {
        super().loadImage('img/8_coin/coin_1.png');
        this.x = 200 + Math.random() * 2500; 
        this.x = x + 150;
        this.y = y;
        this.height = 50;
        this.width = 50;
        this.animate();

    }   
}