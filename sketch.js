/*
This sketch is a visual animation that incorporates various elements such as clouds, planes, a ViewCube, webcam video, and a sound visualizer. It calls the corresponding keyPressed functions for the webcam, ViewCube, and sound visualizer, as well as allows the user to switch between two different modes by pressing the '2' key. The inital mode has a blue background set, clouds and planes are drawn using the beat object, and the ViewCube, webcam video, and sound visualizer are drawn. The other mode has a black background set, stars as random white points are drawn, and the rainbow animation is drawn using the beat object. The ViewCube, webcam video, and sound visualizer are also drawn.
Tyler Santos, n10689150
Image credit:
Glider image by Firkin,
https://assets.onlinelabels.com/images/clip-art/Firkin/Glider%202%20silhouette-274048.png
 */

// Resolution of the canvas along the X-axis
let resolutionX = 1280;

// Resolution of the canvas along the Y-axis
let resolutionY = 720;

// Counter variable
let counter = 0;

// Flag variable 1
let check1 = true;

// Flag variable 2
let check2 = false;

// ViewCube object
let cube;

// Audio object for the song
let song;

// Webcam object
let webcam;

// BeatVisualiser object
let beat;

// SoundVisualiser object
let sound;

// Plane image variable
let planeImage;

// Animation objects for planes
let plane1;
let plane2;

// Animation objects for clouds
let cloud1;
let cloud2;
let cloud3;
let cloud4;

// Preload function to load external assets
function preload() {
  // Load the audio file
  song = new Audio('song.mp3');

  // Load the plane image
  planeImage = loadImage('plane.png');
}

function setup() {
  // Create a WebGL canvas with the specified dimensions
  createCanvas(windowWidth, windowWidth * (resolutionY / resolutionX), WEBGL);

  // Initialize the webcam with the specified resolution
  webcam = new Webcam(resolutionX, resolutionY);

  // Play the song
  song.play();

  // Create a BeatVisualiser object
  beat = new BeatVisualiser();

  // Create Animation objects for clouds with initial positions and sizes
  cloud1 = new Animation(-width / 5, -height / 5 * 2, height / 10);
  cloud2 = new Animation(-width / 5 * 2, height / 5, height / 10);
  cloud3 = new Animation(width / 5, height / 5 * 2, height / 10);
  cloud4 = new Animation(width / 5 * 2, -height / 5, height / 10);

  // Create Animation objects for planes with initial positions, size, and inversion flags
  plane1 = new Animation(-width / 3, -height / 3, height / 6, true);
  plane2 = new Animation(width / 3, height / 3, height / 6, false);

  // Create a ViewCube object
  cube = new ViewCube();

  // Create a SoundVisualiser object
  sound = new SoundVisualiser();
}

function draw() {
  // Check the value of flag variable 1
  if (check1 == true) {
    // Set the background color
    background('#91B7D9');

    // Draw the cloud animation and planes
    beat.drawCloud(height / 3);
    cloud1.drawCloud();
    cloud2.drawCloud();
    cloud3.drawCloud();
    cloud4.drawCloud();
    plane1.drawPlane(planeImage);
    plane2.drawPlane(planeImage);
  } else {
    // Check the value of flag variable 2
    if (!check2) {
      // Set the background color to black
      background(0);

      // Set flag variable 2 to true
      check2 = true;
    }

    // Draw stars at random points in white stroke color
    stroke("white");
    strokeWeight(random(1, 3));
    point(random(-width / 2, width / 2), random(-height / 2, height / 2));

    // Draw the rainbow animation
    beat.drawRainbow(height / 1.5);
  }

  // Draw the ViewCube, webcam video, and sound visualizer
  cube.draw(height / 3, webcam.getVideo());
  sound.draw();
}

function keyPressed() {
  // Call the corresponding keyPressed functions for webcam, ViewCube, and sound visualizer
  webcam.keyPressed();
  cube.keyPressed();
  sound.keyPressed();

  // Check if the key pressed is '2'
  if (key == '2') {
    // Check the value of the counter variable
    if (counter == 0) {
      // Set flag variable 1 to false
      check1 = false;

      // Increment the counter variable
      counter++;
    } else {
      // Set flag variable 1 to true
      check1 = true;

      // Set flag variable 2 to false
      check2 = false;

      // Decrement the counter variable
      counter--;
    }
  }
}
