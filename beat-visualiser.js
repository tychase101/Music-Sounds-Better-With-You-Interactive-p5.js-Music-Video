/*
This class represents a beat visualizer component. It combines the functionality to draw a cloud and a rainbow that dynamically change in size based on elapsed time since the last beat. The size of the visual elements is interpolated between a minimum size and a maximum size, providing a dynamic and responsive visualization based on 118 bpm music. 
Tyler Santos, n10689150
 */

class BeatVisualiser {
  constructor() {
    // Beats per minute
    this.bpm = 118;
    
    // Time interval between beats in milliseconds
    this.interval = 60000 / this.bpm;
  }

  drawCloud(minSize) {
    // Set fill color to white
    fill('white');
    
    // Create a new Cloud object
    let cloud = new Cloud();
    
    // Maximum size of the cloud
    let maxSize = minSize * 1.5;
    
    // Elapsed time since the last beat
    let elapsedTime = millis() % this.interval;
    
    // Normalized time value between 0 and 1
    let t = min(1, elapsedTime / 1000);
    
    // Interpolate between minSize and maxSize based on the normalized time
    let size = lerp(minSize, maxSize, t);
    
    // Draw the cloud at the specified position and size
    cloud.draw(-size/25, 0, size);
  }
  
  drawRainbow(minSize) {
    // Create a new Rainbow object
    let rainbow = new Rainbow();
    
    // Maximum size of the rainbow
    let maxSize = minSize * 1.5;
    
    // Elapsed time since the last beat
    let elapsedTime = millis() % this.interval;
    
    // Normalized time value between 0 and 1
    let t = min(1, elapsedTime / 1000);
    
    // Interpolate between minSize and maxSize based on the normalized time
    let size = lerp(minSize, maxSize, t);
    
    // Remove any existing rainbow at the specified position and size
    rainbow.remove(0, 0, maxSize);
    // Draw the rainbow at the specified position and size
    rainbow.draw(0, 0, size);
   }
}