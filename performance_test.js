let dummies = [];
const NUM_DUMMIES = 100;

function setup() {
  createCanvas(windowWidth, windowHeight);
  // Create test dummies
  for (let i = 0; i < NUM_DUMMIES; i++) {
    dummies.push({
      x: random(width),
      y: random(height),
      leftEye: { x: -11, y: -11 },
      rightEye: { x: 11, y: 11 }
    });
  }
  frameRate(60);
}

function draw() {
  background(220);
  let fps = frameRate();
  
  // Update and draw all dummies
  for (let dummy of dummies) {
    // Basic eye tracking
    let dx = mouseX - dummy.x;
    let dy = mouseY - dummy.y;
    let angle = atan2(dy, dx);
    let dist = min(10, sqrt(dx*dx + dy*dy) / 10);
    
    // Update eye positions
    dummy.leftEye.x = -11 + cos(angle) * dist;
    dummy.leftEye.y = -11 + sin(angle) * dist;
    dummy.rightEye.x = 11 + cos(angle) * dist;
    dummy.rightEye.y = 11 + sin(angle) * dist;
    
    // Draw dummy (simplified)
    push();
    translate(dummy.x, dummy.y);
    // Body outline
    fill('#A5D5F4');
    rect(-20, -20, 40, 40);
    // Eyes
    fill('#F7F0DE');
    ellipse(-11, -11, 20, 20);
    fill('#E9E2CB');
    ellipse(11, 11, 20, 20);
    // Pupils
    fill(0);
    ellipse(dummy.leftEye.x, dummy.leftEye.y, 8, 8);
    ellipse(dummy.rightEye.x, dummy.rightEye.y, 8, 8);
    pop();
  }
  
  // Show FPS
  fill(0);
  textSize(16);
  text('FPS: ' + fps.toFixed(1), 10, 20);
  text('Dummies: ' + NUM_DUMMIES, 10, 40);
}