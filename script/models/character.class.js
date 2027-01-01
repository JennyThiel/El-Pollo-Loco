class Character extends MovableObject {
    y = 35;
    width = 120;
    height = 300;
    offset = { top: 116, left: 18, right: 18, bottom: 2 };
    speed = 10;
    bottles = 0;
    coins = 0;

    IMAGES_WALKING = [
        'img/2_character_pepe/2_walk/W-21.png',
        'img/2_character_pepe/2_walk/W-22.png',
        'img/2_character_pepe/2_walk/W-23.png',
        'img/2_character_pepe/2_walk/W-24.png',
        'img/2_character_pepe/2_walk/W-25.png',
        'img/2_character_pepe/2_walk/W-26.png',
    ];

    IMAGES_JUMPING = [
        'img/2_character_pepe/3_jump/J-31.png',
        'img/2_character_pepe/3_jump/J-32.png',
        'img/2_character_pepe/3_jump/J-33.png',
        'img/2_character_pepe/3_jump/J-34.png',
        'img/2_character_pepe/3_jump/J-35.png',
        'img/2_character_pepe/3_jump/J-36.png',
        'img/2_character_pepe/3_jump/J-37.png',
        'img/2_character_pepe/3_jump/J-38.png',
        'img/2_character_pepe/3_jump/J-39.png',
    ];

    IMAGES_DEAD = [
       'img/2_character_pepe/5_dead/D-51.png',
       'img/2_character_pepe/5_dead/D-52.png',
       'img/2_character_pepe/5_dead/D-53.png',
       'img/2_character_pepe/5_dead/D-54.png',
       'img/2_character_pepe/5_dead/D-55.png',
       'img/2_character_pepe/5_dead/D-56.png',
       'img/2_character_pepe/5_dead/D-57.png',
    ];

    IMAGES_HURT = [
        'img/2_character_pepe/4_hurt/H-41.png',
        'img/2_character_pepe/4_hurt/H-42.png',
        'img/2_character_pepe/4_hurt/H-43.png',
    ];

    IMAGES_IDLE = [
        'img/2_character_pepe/1_idle/idle/I-1.png',
        'img/2_character_pepe/1_idle/idle/I-2.png',
        'img/2_character_pepe/1_idle/idle/I-3.png',
        'img/2_character_pepe/1_idle/idle/I-4.png',
        'img/2_character_pepe/1_idle/idle/I-5.png',
        'img/2_character_pepe/1_idle/idle/I-6.png',
        'img/2_character_pepe/1_idle/idle/I-7.png',
        'img/2_character_pepe/1_idle/idle/I-8.png',
        'img/2_character_pepe/1_idle/idle/I-9.png',
        'img/2_character_pepe/1_idle/idle/I-10.png',
    ];

    IMAGES_LONG_IDLE = [
       'img/2_character_pepe/1_idle/long_idle/I-11.png',
       'img/2_character_pepe/1_idle/long_idle/I-12.png',
       'img/2_character_pepe/1_idle/long_idle/I-13.png',
       'img/2_character_pepe/1_idle/long_idle/I-14.png',
       'img/2_character_pepe/1_idle/long_idle/I-15.png',
       'img/2_character_pepe/1_idle/long_idle/I-16.png',
       'img/2_character_pepe/1_idle/long_idle/I-17.png',
       'img/2_character_pepe/1_idle/long_idle/I-18.png',
       'img/2_character_pepe/1_idle/long_idle/I-19.png',
       'img/2_character_pepe/1_idle/long_idle/I-20.png',
    ];

    world;
    lastAction = Date.now();
    walkingSound = new Audio('sounds/walking.mp3');

    constructor() {
        super().loadImage(this.IMAGES_WALKING[0]);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_IDLE);
        this.loadImages(this.IMAGES_LONG_IDLE);
        this.applyGravity();
    }

    animate() {
        setInterval(() => this.handleInput(), 1000 / 60);
        setInterval(() => this.playCharacterAnimation(), 20);
    }

    handleInput() {
        if (this.isDead() ||  this.world.gameEnded) {
            this.walkingSound.pause();
            return;
        }
        this.setLastAction();
        this.moveCharacter();
        this.world.cameraX = -this.x + 100;
    } 

      setLastAction() {
        let k = this.world.keyboard;
        if (k.RIGHT || k.LEFT || k.SPACE || k.D || this.isAboveGround()) {
            this.lastAction = Date.now();
        }
    }

    moveCharacter() {
        this.walkingSound.pause();
        let k = this.world.keyboard;
        if (k.RIGHT && this.x < this.world.level.levelEndX) {
            this.moveRight();
            this.otherDirection = false;
            this.walkingSound.play();
        }
        if (k.LEFT && this.x > -620) {
            this.moveLeft();
            this.walkingSound.play();
            this.otherDirection = true;
        }
        if (k.SPACE && !this.isAboveGround()) {
            this.jump();
        }
    }
 
    playCharacterAnimation() {
        if (this.isDead()) {
            this.playAnimationOnce(this.IMAGES_DEAD);
        } else if (this.isHurt()) {
            this.playAnimation(this.IMAGES_HURT);
        } else if (this.isAboveGround()) {
            this.playAnimation(this.IMAGES_JUMPING);
        } else if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
            this.playAnimation(this.IMAGES_WALKING);
        } else {
            this.playIdleAnimation();  
        }
    }

    playIdleAnimation() {
        let idleTime = Date.now() - this.lastAction;
        if (idleTime > 12000) {
            this.playAnimation(this.IMAGES_LONG_IDLE);
        } else if (idleTime > 1000) {
            this.playAnimation(this.IMAGES_IDLE);
        }
    }

}