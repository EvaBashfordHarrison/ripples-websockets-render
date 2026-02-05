let s = 20;
let ripples = [];
let pressTime = 0;
let pg;

const socket = io();
let drawIsOn = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  colorMode(HSB, 360, 100, 100, 100);

  // header text 
  pg = createGraphics(windowWidth, 650);
  pg.textFont('courier new')
  pg.textSize(18);
  pg.fill(255);
  pg.noStroke();
  pg.text('This is about presence. Is anyone there? \nTouch/drag the screen to start', 50,50,width - 100);
  noCursor(); // remove normal cursor 

  socket.on("newRipple", () => {
    console.log("drawing");
  })
}

function draw() {
  background(0);

  for (let r of ripples) {
    r.move();
    r.display();
  }
  // if (mouseIsPressed) {
  //   let newRipple = new GrowingRipple(mouseX, mouseY);
  //   ripples.push(newRipple);
  // }
  // this is the cursor 
  fill("#2FC1FE")
  circle(mouseX, mouseY, 20);

  // load header text 
  image(pg, 0, 0);
}

// when user drags the cursor across the screen 
function mouseDragged() {
  console.log("mouse");
  let xPos = mouseX;
  let yPos = mouseY;
  let spawnTime = Date.now();
  let randomSeed = random(100000);
  socket.emit("newRipple", {
    xPos,
    yPos,
    spawnTime,
    randomSeed,
  })
  createNewRipple(xPos, yPos, spawnTime, randomSeed);
}

function drawStuff(data) {
  console.log("emit new ripple");

}

socket.on('newRipple', (data) => {
  createNewRipple(data.xPos, data.yPos, data.spawnTime, data.randomSeed);
})

function createNewRipple(x, y, spawnTime, randomSeed) {
  console.log(x,y);
  // x, y, spawnTime, randomSeed
  let newRipple = new GrowingRipple(x, y, spawnTime, randomSeed);
  ripples.push(newRipple);
}

// ----------------------------- class 

// --- THE BLUEPRINT ---
class GrowingRipple {
  constructor(x, y, spawnTime, rndSeed) {
    this.x = x;
    this.y = y;
    this.size = 1; // Each ripple starts at its own size 1
    this.opacity = 255;
    this.sw = 1;
    // this.offset = random(5)
    // this.timer = millis();
    this.spawnTime = spawnTime;
    randomSeed(rndSeed);
    this.c = random(166,215); // blue value 
    this.start = random(0,360);
    this.stop = random(60,360)
  }

  move() {
    // this.size += 20;
    // this.opacity -= 5;
    // this.sw += 0.5;
  }

  display() {

    let age = (Date.now() - this.spawnTime) * 0.02;
    let size = this.size + age * 10;
    let opacity = this.opacity - age * 10;
    let sw = this.sw + age * 0.1;
    
    console.log(opacity);
    noFill();
    strokeWeight(sw);
    strokeCap(SQUARE);

    stroke(this.c, 80,60, opacity)
    arc(this.x, this.y, size, size, this.start, this.stop);

  }
}