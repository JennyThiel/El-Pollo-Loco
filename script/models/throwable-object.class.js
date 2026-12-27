class ThrowableObject extends MovableObject {

    IMAGES_ROTATION = [
       'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
       'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
       'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
       'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png',
    ]

    IMAGES_SPLASH = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png',
    ]

    constructor(x, y) {
        super().loadImage(this.IMAGES_ROTATION[0]);
        this.loadImages(this.IMAGES_ROTATION);
        this.loadImages(this.IMAGES_SPLASH);
        this.x = x;
        this.y = y;
        this.height = 60;
        this.width = 40;
        this.offset = { top: 10, left: 10, right: 10, bottom: 10 };
        this.groundY = 360;
        this.splashed = false;
        this.splashDone = false;
        this.throw();
        this.animate();
    }
    
    animate() {
        setInterval(() => {
            if (!this.splashed) {
                this.playAnimation(this.IMAGES_ROTATION);
            }
        }, 100);
    }

    throw() {
        this.speedY = 30;
        this.applyGravity();
        setInterval(() => {
            if (!this.splashed) {
                this.x += 10;
            }
        }, 25);
    }

    isAboveGround() {
        return !this.splashed && this.y < this.groundY;
    }

    splash() {
        if (this.splashed) return;
        this.splashed = true;
        this.speedY = 0;
        this.speed = 0;
        this.currentDeadImage = 0;
        let splashInterval = setInterval(() => {
            this.playAnimationOnce(this.IMAGES_SPLASH);
            if (this.currentDeadImage >= this.IMAGES_SPLASH.length) {
                clearInterval(splashInterval);
                this.splashDone = true;
            }
        }, 100);
    }
}
