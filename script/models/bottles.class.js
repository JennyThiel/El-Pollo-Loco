class Bottle extends MovableObject {
    y = 367;
    width = 50;
    height = 60;
    offset = { top: 10, left: 10, right: 10, bottom: 0 };

    IMAGES = [
        'img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img/6_salsa_bottle/2_salsa_bottle_on_ground.png',
    ];

    constructor(x, imageIndex = 0) {
        super().loadImage(this.IMAGES[imageIndex % this.IMAGES.length]);
        this.x = x;
    }
}