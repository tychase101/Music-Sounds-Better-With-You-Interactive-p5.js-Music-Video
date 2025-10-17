/*
This class represents a rainbow visualization component. It encapsulates the functionality to draw and remove a rainbow shape on a canvas. The class uses an array of colours to represent the rainbow's arc segments and provides methods to customize the position, size, and rendering of the rainbow shape.
Tyler Santos, n10689150
 */

class Rainbow {
  constructor() {
    // Array of colors for the rainbow
    this.colours = ['pink', 'purple', 'indigo', 'blue', 'green', 'yellow', 'orange', 'red'];
    
    // Starting angle for the arc of the rainbow
    this.startAngle = PI;
    
    // Ending angle for the arc of the rainbow
    this.endAngle = 0; 
    
    // Mode for rendering the arc of the rainbow
    this.mode = CHORD; 
  }
  
  // Method to draw the rainbow
  draw(x, y, size) {
    noStroke();
    rectMode(CENTER);

    let radius = size / 10;
    let extention = radius * 4;
    
    for(let i = 10; i > 0; i--) {
      if(i < 3) {
        // Set fill color to the first color in the array
        fill(this.colours[0]);
      }
      else {
        // Set fill color based on index in the array
        fill(this.colours[i - 3]);
      }
      // Draw the arc of the rainbow
      arc(x, y, radius * i, radius * i, this.startAngle, this.endAngle, this.mode);
      
      // Draw a rectangle below the arc for extending the rainbow's base
      rect(x, y + extention / 2, radius * i, extention);
    }
  }
  
  // Method to remove the rainbow
  remove(x, y, size) {
    noStroke();
    rectMode(CENTER);
    
    // Set fill color to black
    fill(0);
    // Draw a black arc to cover the rainbow
    arc(x, y, size, size, this.startAngle, this.endAngle, this.mode);
    // Draw a black rectangle below the arc to cover the rainbow's base extension
    rect(x, y + size / 4, size, size / 2);
  }
}
