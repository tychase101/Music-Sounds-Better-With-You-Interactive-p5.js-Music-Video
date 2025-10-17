/*
This class represents a 3D cube object with the ability to rotate and display different views. It manages the rotation angles and animation of a 3D cube, provides different views based on key presses, and handles the rendering of the cube with applied transformations.
Tyler Santos, n10689150
 */

class ViewCube {
  constructor() {
    // Current rotation angle along the X-axis
    this.rotationAngleX = 0;
    
    // Current rotation angle along the Y-axis
    this.rotationAngleY = 0;
    
    // Target rotation angle along the X-axis
    this.targetRotationAngleX = 0;
    
    // Target rotation angle along the Y-axis
    this.targetRotationAngleY = 0;
    
    // Duration of rotation animation in seconds
    this.rotationDuration = 2;
    
    // Start time of rotation animation
    this.rotationStartTime = undefined;
    
    // Flag to check a condition
    this.check = true;
    
    // Counter variable 1
    this.counter1 = 0;
    
    // Counter variable 2
    this.counter2 = 0;
    
    // Counter variable 3
    this.counter3 = 0;
  }

  draw(size, video) {
    // Set the fill color to black
    fill(0);
    
    // Disable stroke
    noStroke();
    
    // Check if rotation animation is in progress
    if (this.rotationStartTime != undefined) {
      // Calculate elapsed time since rotation animation started
      let elapsedTime = (millis() - this.rotationStartTime) / 1000;
      
      // Calculate the interpolation factor between 0 and 1 based on elapsed time and rotation duration
      let t = min(1, elapsedTime / this.rotationDuration);
      
      // Interpolate the current rotation angles towards the target rotation angles using the interpolation factor
      this.rotationAngleX = lerp(this.rotationAngleX, this.targetRotationAngleX, t);
      this.rotationAngleY = lerp(this.rotationAngleY, this.targetRotationAngleY, t);
      
      // Check if the animation has completed (t = 1)
      if (t == 1) {
        // Reset the rotation start time to indicate animation completion
        this.rotationStartTime = undefined;
      }
    }
    
    // Apply rotation transformations to the cube
    rotateX(this.rotationAngleX);
    rotateY(this.rotationAngleY);
    
    // Check if the condition is true
    if (this.check == true) {
      // Apply the video texture to the cube
      texture(video);
    }
    
    // Draw the cube with the specified size
    box(size);
  }

  keyPressed() {
    // Check if key 1 is pressed
    if (key == '1') {
      // Check if the condition is true
      if (this.check == true) {
        // Reset the rotation angles to default values for view 1
        this.rotationAngleX = 0;
        this.rotationAngleY = PI / 2;
        this.targetRotationAngleX = 0;
        this.targetRotationAngleY = 0;
      } 
      else {
        // Rotate the cube by 90 degrees along the Y-axis for view 1
        this.targetRotationAngleY += PI / 2;
      }
    } 
    // Check if key 3 is pressed
    else if (key == '3') {
      // Check if the condition is true
      if (this.check == true) {
        // Reset the rotation angles to default values for view 3
        this.rotationAngleX = 0;
        this.rotationAngleY = 0;
        this.targetRotationAngleX = 0;
        this.targetRotationAngleY = PI / 2;
      } 
      else {
        // Rotate the cube by -90 degrees along the Y-axis for view 3
        this.targetRotationAngleY -= PI / 2;
      }
    }
    // Check if key 2 is pressed
    else if (key == '2') {
      // Check the value of counter variable 1
      if (this.counter1 == 0) {
        // Reset the rotation angles to default values for view 2
        this.rotationAngleX = 0;
        this.rotationAngleY = 0;
        this.targetRotationAngleX = -PI / 2;
        this.targetRotationAngleY = 0;
        
        // Increment counter variable 1
        this.counter1++;
      } 
      else {
        // Reset the rotation angles to default values for view 1
        this.rotationAngleX = -PI / 2;
        this.rotationAngleY = 0;
        this.targetRotationAngleX = 0;
        this.targetRotationAngleY = 0;
        
        // Decrement counter variable 1
        this.counter1--;
      }
      
      // Check the value of counter variable 2
      if (this.counter2 != 0) {
        // Set the condition to true
        this.check = true;
        
        // Increment counter variable 2
        this.counter2++;
      } 
      else {
        // Set the condition to false
        this.check = false;
        
        // Decrement counter variable 2
        this.counter2--;
      }
    }
    
    // Set the rotation start time to the current time
    this.rotationStartTime = millis();
  }
}
