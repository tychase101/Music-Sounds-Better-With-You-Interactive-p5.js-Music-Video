/*
This class represents an animation component that can draw a cloud and a plane image. It encapsulates the functionality to draw the animation moving horizontally across the canvas and reseting its position or changing direction when reaching the boundaries. The class constructor initializes the animation's position, size, inversion flag, color, and random size.
Tyler Santos, n10689150
 */

class Animation {
  constructor(x, y, size, invert = 0) {
    // x-coordinate of the animation
    this.x = x;
    
    // y-coordinate of the animation
    this.y = y;
    
    // size of the animation
    this.size = size;
    
    // flag to indicate whether the animation is inverted or not
    this.invert = invert;
    
    // color value for the animation (randomly generated)
    this.colour = random(200, 240);
    
    // random size for the animation
    this.randomSize = random(this.size, this.size * 2);
  }
  
  drawCloud() {
    // set the fill color for the cloud
    fill(this.colour);
    
    // create a new instance of the Cloud class
    let cloud = new Cloud();
    
    // if the animation is outside the right boundary of the canvas
    if (this.x - this.size/2 >= width/2) {
      
      // move the animation to the left boundary of the canvas
      this.x = -width/2 - this.size/2;
      
      // randomly assign a new y-coordinate within the canvas
      this.y = random(-height/2 + this.size/2, height/2 - this.size/2);
      
      // generate a new random color for the cloud
      this.colour = random(200, 240);
      
      // generate a new random size for the cloud
      this.randomSize = random(this.size, this.size * 2);
    }
    
    // draw the cloud at the current x, y position with the random size
    cloud.draw(this.x, this.y, this.randomSize);
    
    // move the animation horizontally by a small increment
    this.x += 0.3;
  }
  
  drawPlane(img) {
    // set the image mode to draw the image from its center
    imageMode(CENTER);
    
    // if the animation is outside the left boundary of the canvas
    if (this.x + this.size/2 <= -width/2) {
      
      // set the invert flag to true
      this.invert = true;
      
      // randomly assign a new y-coordinate above the canvas
      this.y = random(-this.size, -height/2 + this.size/2);
    }
    // if the animation is outside the right boundary of the canvas
    else if (this.x - this.size/2 >= width/2) {
      
      // set the invert flag to false
      this.invert = false;
      
      // randomly assign a new y-coordinate below the canvas
      this.y = random(this.size, height/2 - this.size/2);
    }
    
    // if the animation is not inverted
    if (!this.invert) {
      // flip the image horizontally
      scale(-1, 1);
      
      // draw the image at the current x, y position with the given size
      image(img, this.x, this.y, this.size, this.size);
      
      // move the animation horizontally to the left by 1 unit
      this.x -= 1;
    }
    // if the animation is inverted
    else {
      
      // flip the image horizontally
      scale(-1, 1);
      
      // draw the image at the negative x position to create the inverted effect
      image(img, -this.x, this.y, this.size, this.size);
      
      // move the animation horizontally to the right by 1 unit
      this.x += 1;
    }
  }
}
