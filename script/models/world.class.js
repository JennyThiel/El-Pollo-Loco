class World {
    character = new Character();
    level = level1;
    canvas;
    ctx; //context
    keyboard;
    cameraX = 0;
    statusBar = new StatusBar();
    statusBarBottle = new StatusBarBottle();
    statusBarCoin = new StatusBarCoin();
    statusBarEndboss = new StatusBarEndboss();
    gameEnded = false;
    endScreenImage = null;
    throwableObjects = [];
    coins;
    coinsStart = [];

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.coins = this.level.coins || [];
        this.coinsStart = this.coins.slice();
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
            if (this.gameEnded) return;
            this.checkCollisions();
            this.checkThrowObject();
            this.checkBottleCollisions();
            this.checkThrowObjectCollisions();
            this.checkThrowableCollisions();
        }, 200);
    }

    checkThrowObject() {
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
             if (!enemy.isDead() && this.isCollidingWithOffsets(this.character, enemy)) {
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
        return this.isCollidingWithOffsets(this.character, bottle);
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

    checkCoinCollisions() {
        for (let i = this.coins.length - 1; i >= 0; i--) {
            if (this.isCollidingWithOffsets(this.character, this.coins[i])) {
                this.collectCoin(i);
            }
        }
    }

    collectCoin(index) {
        this.coins.splice(index, 1);
        this.character.coins++;
        this.updateCoinBar();
    }

    updateCoinBar() {
        this.statusBarCoin.setPercentage(Math.round(this.character.coins / this.coinsStart.length * 100));
    }

    checkThrowObjectCollisions() {
        for (let i = this.throwableObjects.length - 1; i >= 0; i--) {
            let bottle = this.throwableObjects[i];
            if (bottle.splashDone) {
                this.throwableObjects.splice(i, 1);
            } else if (!bottle.splashed) {
                this.checkBottleCollidingEnemy(bottle);
                this.checkBottleOnGroundSplash(bottle)             }
        }
    }

    checkBottleOnGroundSplash(bottle) {
        if (!bottle.splashed && bottle.y + bottle.height >= bottle.groundY) {
            bottle.splash();
        }
    }

    checkBottleCollidingEnemy(bottle) {
        for (let enemy of this.level.enemies) {
            if (bottle.splashed) break;
            if (!enemy.isDead() && this.isBottleCollidingEnemy(bottle, enemy)) {
                bottle.splash();
                enemy.hit();
                if (enemy instanceof Endboss) {
                    this.statusBarEndboss.setPercentage(enemy.energy);
                    if (enemy.isDead()) {
                        setTimeout(() => this.endGame(), 1500);
                    }
                }
            }
            if (enemy.isDead() && !(enemy instanceof Endboss)) {
                this.level.enemies.splice(this.level.enemies.indexOf(enemy), 1);
            } 
        }
    } 

    isBottleCollidingEnemy(bottle, enemy) {
        return this.isCollidingWithOffsets(bottle, enemy);
    }

    isCollidingWithOffsets(a, b) {
        let ao = a.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        let bo = b.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        return a.x + a.width - ao.right > b.x + bo.left &&
            a.x + ao.left < b.x + b.width - bo.right &&
            a.y + a.height - ao.bottom > b.y + bo.top &&
            a.y + ao.top < b.y + b.height - bo.bottom;
    }

    endGame() {
        this.gameEnded = true;
        this.level.enemies = this.level.enemies.filter(enemy => !(enemy instanceof Endboss) || !enemy.isDead());
        this.showEndImage('img/You won, you lost/You Win A.png'); 
    }

    showEndImage(path) {
        let img = new Image();
        img.src = path;
        this.endScreenImage = img;
    }

    drawEndScreen() {
        if (this.endScreenImage && this.endScreenImage.complete) {
            this.ctx.drawImage(this.endScreenImage, 0, 0, this.canvas.width, this.canvas.height);
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
         if (this.gameEnded) {
            this.drawEndScreen();
            requestAnimationFrame(() => this.draw());
            return;
        }
        this.ctx.translate(this.cameraX, 0);
        this.addToObjectMap(this.level.backgroundObjects);
        this.ctx.translate(-this.cameraX, 0);
        // ----- Space for Fixed Objects -----
        this.addToMap(this.statusBar);
        this.addToMap(this.statusBarBottle);
        this.addToMap(this.statusBarCoin);
        this.ctx.translate(this.cameraX, 0); // Forwards
        this.addToMap(this.character);
        this.addToObjectMap(this.level.clouds);
        this.addToObjectMap(this.level.enemies);
        this.addToMap(this.statusBarEndboss);
        this.addToObjectMap(this.throwableObjects);
        this.addToObjectMap(this.coins);
        this.addToObjectMap(this.level.bottles);
        this.ctx.translate(-this.cameraX, 0);
        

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