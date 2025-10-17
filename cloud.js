/*
This class represents a cloud visualization component. It encapsulates the functionality to draw a cloud shape consisting of multiple ellipses on a canvas. The position, size, and appearance of the cloud can be customized by specifying the coordinates (x, y) and the size parameter in the draw() method.
Tyler Santos, n10689150
 */

class Cloud {
  constructor() {
    // Empty constructor for the cloud class
  }
  
  draw(x, y, size) {
    // Disable stroke for the cloud
    noStroke();

    // Width of each ellipse in the cloud
    let ellipseWidth = size;
    
    // Height of each ellipse in the cloud
    let ellipseHeight = size;
    
    // Offset used to position the ellipses
    let offset = size * 0.2;

    // Draw the ellipses to form the cloud shape
    ellipse(x, y, ellipseWidth, ellipseHeight);
    ellipse(x - offset * 2, y, ellipseWidth, ellipseHeight);
    ellipse(x - offset, y - offset, ellipseWidth, ellipseHeight);
    ellipse(x + offset, y - offset, ellipseWidth, ellipseHeight);
    ellipse(x - offset, y + offset, ellipseWidth, ellipseHeight);
    ellipse(x + offset, y + offset, ellipseWidth, ellipseHeight);
    ellipse(x + offset * 2, y - offset, ellipseWidth, ellipseHeight);
    ellipse(x + offset * 2, y + offset, ellipseWidth, ellipseHeight);
  } 
}