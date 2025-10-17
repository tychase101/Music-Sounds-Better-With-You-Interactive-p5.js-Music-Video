/*
This class is responsible for handling webcam functionality within the context of the sketch. It encapsulates the necessary operations to capture video from the webcam, apply effects to the video frames, and handle key presses for toggling effects.
Tyler Santos, n10689150
 */

// Class for handling webcam functionality
class Webcam {
  constructor(resX, resY) {
    // Create a video capture object
    this.video = createCapture(VIDEO);
    
    // Set the size of the video
    this.video.size(resX, resY);
    
    // Hide the video element
    this.video.hide();
    
    // Create a graphics object for video texture
    this.videoTexture = createGraphics(resY, resY);
    
    // Calculate the cropping position for the video
    this.cropX = (resX - resY) / 2;
    
    // Counter for video effects
    this.counter1 = 0;
    
    // Counter for toggle effect
    this.counter2 = 0;
    
    // Flag for toggle effect
    this.check = true;
  }

  // Get the video frame with applied effects
  getVideo() {
    // Flip the video horizontally
    scale(-1, 1);
    
    // Copy the video frame to the graphics object with cropping
    this.videoTexture.image(this.video, 0, 0, this.resY,
      this.resY, this.cropX, 0, this.resY, this.resY
    );
    
    // Apply different effects based on the counter
    switch (abs(this.counter1 % 4)) {
      case 0:
        // Apply opaque effect
        this.videoTexture.filter(OPAQUE);
        break;
      case 1:
        // Apply grayscale effect
        this.videoTexture.filter(GRAY);
        break;
      case 2:
        // Apply posterize effect with 6 levels
        this.videoTexture.filter(POSTERIZE, 6);
        break;
      case 3:
        // Apply threshold effect with threshold value 0.3
        this.videoTexture.filter(THRESHOLD, 0.3);
        break;
    }
    // Return the video texture with applied effects
    return this.videoTexture;
  }
  
  // Handle key presses
  keyPressed() {
    // If '1' key is pressed
    if (key == '1') {
      // If toggle flag is true
      if (this.check) {
        // Decrease the counter for video effects
        this.counter1--;
      }
    } 
    // If '3' key is pressed
    else if (key == '3') {
      // If toggle flag is true
      if (this.check) {
        // Increase the counter for video effects
        this.counter1++;
      }
    }
    // If '2' key is pressed
    else if (key == '2') {
      // If toggle counter is 0
      if (this.counter2 == 0) {
        // Set toggle flag to false
        this.check = false;
        
        // Increase toggle counter
        this.counter2++;
      } 
      else {
        // Set toggle flag to true
        this.check = true;
        
        // Decrease toggle counter
        this.counter2--;
      }
    } 
  }
}