class World {
    character = new Character();
    level = level1;
    canvas;
    ctx; //context
    keyboard;
    camera_x = 0;
    statusBar = new StatusBar();
    statusBarBottle = new StatusBarBottle();
    statusBarCoin = new StatusBarCoin();
    statusBarEndboss = new StatusBarEndboss();
    throwableObjects = [];
    coin;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.coin = this.level.coins || [];
        this.bottlesStart = this.level.bottles.slice();
        this.draw();
        this.setWorld();
        this.run();
    }

    setWorld() {
        this.character.world = this;
        this.character.animate();
    }

    run() {
        setInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
            this.checkBottleCollisions();
            this.checkThrowableCollisions();
        }, 200);
    }

    checkThrowObjects(){
        if (this.keyboard.D && this.character.bottles > 0) {
            let bottle = new ThrowableObject(this.character.x + 100, this.character.y + 100);
            this.throwableObjects.push(bottle);
            this.character.bottles--;
            this.keyboard.D = false;
            this.updateBottleBar();
        }
    }

    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy)) {
                this.character.hit();
                this.statusBar.setPercentage(this.character.energy)
            }  
        });
    }

    checkBottleCollisions() {
        for (let i = this.level.bottles.length - 1; i >= 0; i--) {
            if (this.isBottleColliding(this.level.bottles[i])) {
                this.collectBottle(i);
            }
        }
    }

    isBottleColliding(bottle) {
        let offset = bottle.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        let c = this.character;
        return c.x + c.width > bottle.x + offset.left &&
            c.x < bottle.x + bottle.width - offset.right &&
            c.y + c.height > bottle.y + offset.top &&
            c.y < bottle.y + bottle.height - offset.bottom;
    }

    collectBottle(index) {
        this.level.bottles.splice(index, 1);
        this.character.bottles++;
        this.updateBottleBar();
        this.respawnBottles();
    }

    respawnBottles() {
        if (this.level.bottles.length === 0) {
            this.level.bottles = this.bottlesStart.slice();
        }
    }

    updateBottleBar() {
        this.statusBarBottle.setPercentage(Math.min(100, this.character.bottles * 20));
    }

    checkThrowableCollisions() {
        for (let i = this.throwableObjects.length - 1; i >= 0; i--) {
            let bottle = this.throwableObjects[i];
            if (bottle.splashDone) {
                this.throwableObjects.splice(i, 1);
            } else if (!bottle.splashed) {
                this.checkBottleHitsEnemy(bottle);
                this.checkBottleOnGround(bottle);
            }
        }
    }

    checkBottleOnGround(bottle) {
        if (!bottle.splashed && bottle.y + bottle.height >= bottle.groundY) {
            bottle.splash();
        }
    }

    checkBottleHitsEnemy(bottle) {
        for (let enemy of this.level.enemies) {
            if (bottle.splashed) break;
            if (!enemy.isDead() && this.isBottleHittingEnemy(bottle, enemy)) {
                bottle.splash();
                enemy.hit();
            }
        }
    }

    isBottleHittingEnemy(bottle, enemy) {
        let bo = bottle.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        let eo = enemy.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        return bottle.x + bottle.width - bo.right > enemy.x + eo.left &&
            bottle.x + bo.left < enemy.x + enemy.width - eo.right &&
            bottle.y + bottle.height - bo.bottom > enemy.y + eo.top &&
            bottle.y + bo.top < enemy.y + enemy.height - eo.bottom;
    }

    // checkCollisionsJump() {
    //     this.level.character.forEach((character) => {
    //         if (this.enemy.isColliding(character)) {
    //             this.enemy.dead();
    //         }
    //     })
    // }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);
        this.addToObjectMap(this.level.backgroundObjects);
        this.ctx.translate(-this.camera_x, 0);
        // ----- Space for Fixed Objeckts -----
        this.addToMap(this.statusBar);
        this.addToMap(this.statusBarBottle);
        this.addToMap(this.statusBarCoin);
        this.ctx.translate(this.camera_x, 0); // Forwards
        this.addToMap(this.character);
        this.addToObjectMap(this.level.clouds);
        this.addToObjectMap(this.level.enemies);
        this.addToMap(this.statusBarEndboss);
        this.addToObjectMap(this.throwableObjects);
        this.addToObjectMap(this.coin);
        this.addToObjectMap(this.level.bottles);
        this.ctx.translate(-this.camera_x, 0);
        

        // Draw() wird hier immer wieder aufgerufen
        let self = this;
        requestAnimationFrame(function() {
            self.draw();
        });
    }

    addToObjectMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        });
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo); 
        }

        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

        if (mo.otherDirection) {
            this.flipImageBack(mo);     
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x *-1;
    }

    flipImageBack(mo) {
        mo.x = mo.x *-1;
        this.ctx.restore();
    }
}