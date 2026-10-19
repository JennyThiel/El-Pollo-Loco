class Cloud extends MovableObject {
    y = 15;
    width = 550;
    height = 200;
    
    


    constructor(imagePath) {
        super().loadImage(imagePath);
    
        this.x = Math.random() * 2500; // Zahl zwischen 200 und 2500
        this.animate();
    }

    animate() {
         setInterval(() => {
            this.moveLeft();
        },1000 / 30); 
    }

 

}