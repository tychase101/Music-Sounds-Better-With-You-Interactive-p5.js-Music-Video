/*
This class represents a sound visualization component. It uses audio input, performs Fast Fourier Transform (FFT) on the input audio, and renders a visual representation of the audio waveform. The class also allows for enabling/disabling the visualization, changing visualization effects through counter variables, and handles key presses to control the visualization behavior.
Tyler Santos, n10689150
 */

class SoundVisualiser {
  constructor() {
    // Create a new audio input object
    this.mic = new p5.AudioIn();
    
    // Start the audio input
    this.mic.start();
    
    // Create a new FFT (Fast Fourier Transform) object
    this.fft = new p5.FFT();
    
    // Set the audio input as the input for the FFT
    this.fft.setInput(this.mic);
    
    // Flag to control visualization
    this.check = false;
    
    // Counter for visualization effect
    this.counter1 = 0;
    
    // Counter for toggle effect
    this.counter2 = 0;
    
    // Array of colors
    this.colours = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'purple'];
  }

  // Method to draw the visualization
  draw() {
    if (this.check == true) { 
      // If visualization is enabled get the waveform data
      let waveform = this.fft.waveform();
      
      // Set the size of the visualization
      let size = height / 3;
      
      // Calculate the x position for the visualization
      let sketchX = (width - size) / 2;
      
      // Calculate the y position for the visualization
      let sketchY = (height - size) / 2;

      strokeWeight(4);
      
      // Set the stroke color based on the counter
      stroke(this.colours[abs(this.counter1 % 7)]);
      rotateX(HALF_PI);
      for (let i = 0; i < abs(this.counter1); i++) {
        rotateZ(HALF_PI);
      }
      translate(-width / 2, -height / 2, height / 3 / 2);

      for (let i = 0; i < waveform.length; i += 20 + abs(this.counter1 * 5)) {
        let x = map(i, 0, waveform.length, sketchX, sketchX + size);
        let y = map(waveform[i], -1, 1, sketchY, sketchY + size);
        point(x, y);
      }
    }
  }
  
  // Method to handle key presses
  keyPressed() {
    // If '1' key is pressed
    if (key == '1') { 
      // If visualization is enabled
      if (this.check) { 
        // Decrease the counter for visualization effect
        this.counter1--;
      }
    } 
    // If '3' key is pressed
    else if (key == '3') { 
      // If visualization is enabled
      if (this.check) { 
        // Increase the counter for visualization effect
        this.counter1++;
      }
    }
    // If '2' key is pressed
    else if (key == '2') { 
      // If toggle counter is 0
      if (this.counter2 == 0) { 
        // Enable the visualization
        this.check = true;
        
        // Increase toggle counter
        this.counter2++;
      } 
      else {
        // Disable the visualization
        this.check = false;
        
        // Decrease toggle counter
        this.counter2--;
      }
    } 
  } 
}
