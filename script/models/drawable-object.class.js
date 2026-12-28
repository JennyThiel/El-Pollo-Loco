class DrawableObject {
    img;
    imageCache = {};
    currentImage = 0;
    x = 20;
    y = 135;
    width = 150;
    height = 300;

    // loadImage(path) {img/test.png}
    loadImage(path) {
        this.img = new Image(); // tihs.img = document.getElementById('image') <img id="image" src>
        this.img.src = path;
    }

    draw(ctx) {
        if (!this.img || !this.img.complete) return;
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
    }

    drawFrame(ctx) {
        if (!(this instanceof Character || this instanceof Chicken || this instanceof Chicks_small || this instanceof Endboss)) return;
        let o = this.offset || { top: 0, left: 0, right: 0, bottom: 0 };
        this.strokeRect(ctx, this.x, this.y, this.width, this.height, 'blue');
        this.strokeRect(ctx, this.x + o.left, this.y + o.top, this.width - o.left - o.right, this.height - o.top - o.bottom, 'red');
    }

    strokeRect(ctx, x, y, width, height, color) {
        ctx.beginPath();
        ctx.lineWidth = '2';
        ctx.strokeStyle = color;
        ctx.rect(x, y, width, height);
        ctx.stroke();
    }
 
    /**
     * 
     * @param {Array} arr -['img/image1.png', 'img/image2.png', 'img/image3.png', ...]
     */
    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            img.style = 'transform scale(-1)';
            this.imageCache[path] = img;
        });
    }
}