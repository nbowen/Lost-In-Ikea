let boy;
let startButton, nextButton, nextButton2, nextButton3, endButton;
let logo, artRoom, foodCourt, animalRoom;
let ikeaCircle;
let player, player2, walls;

let logoWidth = 500;
let logoHeight = 300;
let screen = 0;
let circleHeight = 375;
let circleWidth = 575;

function preload() {
  // Load images with correct paths
  artRoom = loadImage('assets/art.jpg');
  animalRoom = loadImage('assets/stuffed animals.jpg');  
  logo = loadImage('assets/logo.PNG');
}

function setup() {
  createCanvas(600, 400);
  music = loadSound('assest/5. Friday Theme.mp3');
  noStroke();
  textAlign(CENTER);


  
  // Initialize ikeaCircle as an object
  ikeaCircle = {
    x: width / 2,
    y: height / 2,
    width: circleWidth,
    height: circleHeight
  };

  // Initialize buttons
  startButton = new Sprite(width / 2, height / 2 + 100, 60, 30);
  startButton.text = 'START';
  nextButton = new Sprite(-100, -100, 60, 30);
nextButtton2 = new Sprite(-100,-100, 60, 30);

  showBg();

  // Set background color
  background('#0057AD');

  // Draw the IKEA circle
  fill('#FBDA0C');
  ellipse(ikeaCircle.x, ikeaCircle.y, ikeaCircle.width, ikeaCircle.height);

  // Ensure logo image is loaded before displaying
  if (logo) {
    const logoWidth = 600; // Desired width
    const logoHeight = (logo.height / logo.width) * logoWidth; 

    // Maintain aspect ratio
    image(logo, width / 2 - logoWidth/2, height / 2- logoHeight/2, logoWidth, logoHeight);
}
  textFont('Times New Roman Italic', 40);
  fill('#0057AD');
  text("LOST IN", width/2, height/2 -50);

  //Create player sprite
  player = new Sprite(-350, -50, 40, 40);
  player.rotation.lock = 'true';

  //create second player
  player2 = new Sprite( -100, -100, 40, 40);
  player2.rotation.lock = 'true';

  //Create the maze
  walls = new Group();
  walls.collider = 's'; 

  new walls.Sprite(-160, -10, 300, 5,);
  new walls.Sprite(-10, -height/2, 5, height - 15);  
  new walls.Sprite(-150, -60, 5, 100);
  new walls.Sprite(-width/2 - 35, -390, 325, 5);
  new walls.Sprite(-50, -300, 75, 5); 
  new walls.Sprite(-340, -146, 110, 5);
  new walls.Sprite(-340, -250, 110, 5);
  new walls.Sprite(-285, -198, 5, 109);
  new walls.Sprite(-185, -332, 5, 109);
  new walls.Sprite(-190, -197, 185, 5);
  new walls.Sprite(-395, -200, 5, 380);
}

function draw() {
/*
  if (screen <= 5) {
    music.play();
  }
  */
  if (screen === 0) {
    
    print(screen); 
    screen = 1;
  }

  if (startButton.mouse.presses()) {
    print(screen);
    showScreenOne();
    screen = 2;
  }


  if (nextButton.mouse.presses ()) {
    print(screen);
    showFirstMaze();
    
    screen = 3;
  }
  if (screen == 3) {
      background(animalRoom);
        //Move the player
      if (kb.pressing('left')) {
        player.vel.x = -3; 
      } else if (kb.pressing('right')) {
        player.vel.x = 3;
      } else if (kb.pressing('up')) {
        player.vel.y = -3;
      } else if (kb.pressing('down')) {
        player.vel.y = 3;
      } else {
        player.vel.x = 0;
        player.vel.y = 0;
      }
  }

  if (player.y > 395) {
  print(screen);
  player.vel.x = 0;
  player.vel.y = 0;
  showStory2();
    
    // Set background color
    fill('#0057AD');

    // Draw the IKEA circle
    fill('#FBDA0C');
    ellipse(ikeaCircle.x, ikeaCircle.y, ikeaCircle.width, ikeaCircle.height);

    textFont('Times New Roman Italic', 14);
    fill('#0057AD');
    text("Oh no! You've gotten lost while shopping with your mom in IKEA! Though, you\n don't mind considering you've just gone through the fabulous room of stuffed animals.\n You almost consider grabbing all of them so you can take them to your mom so she can\n buy them. You're having a lot of fun, oblivous to the panic you've caused your mom to feel.\n Next up is the art supply and art reference room. ", width/2, height/2 -50);

    nextButton2.pos = {x: width/2, y: height/2 + 100};
  screen = 4;

  }


  
  /*if (nextButton2.mouse.presses ()) {
    print(screen);
    
    nextButton2.x = width/2;
    nextButton2.y = height/2 + 100;
    fill(0);
    nextButton2.text = ("NEXT");
    
    showSecondMaze();
    screen = 5;
  }

  if (screen == 5) {
  background(artRoom);
  //Move the second player
  if (kb.pressing('left')) {
    player2.vel.x = -3; 
  } else if (kb.pressing('right')) {
    player2.vel.x = 3;
  } else if (kb.pressing('up')) {
    player2.vel.y = -3;
  } else if (kb.pressing('down')) {
    player2.vel.y = 3;
  } else {
    player2.vel.x = 0;
    player2.vel.y = 0;
  }

}
*/
}

function showBg() {
  // Set background color
  background('#0057AD');

  // Draw the IKEA circle
  fill('#FBDA0C');
  ellipse(ikeaCircle.x, ikeaCircle.y, ikeaCircle.width, ikeaCircle.height);

  // Ensure logo image is loaded before displaying
  if (logo) {
    const logoWidth = 150; // Desired width
    const logoHeight = (logo.height / logo.width) * logoWidth; 
    
    // Maintain aspect ratio
    image(logo, width / 2 - logoWidth / 2, height / 2 - logoHeight / 2, logoWidth, logoHeight);

  
  }
  //title part 2
  fill('#0057AD');
  textSize(40);
  text("LOST IN", width/2, height/2 -100);
}

function showScreenOne() {
  logo.pos = {x: -100, y: -100};
  startButton.pos = {x: -100, y: -100};
  // Set background color
  background('#0057AD');

  // Draw the IKEA circle
  fill('#FBDA0C');
  ellipse(ikeaCircle.x, ikeaCircle.y, ikeaCircle.width, ikeaCircle.height);

  textFont('Times New Roman Italic', 14);
  fill('#0057AD');
  text("Imagine you are a five year old child who enjoys going anywhere with their mom.\n This time your mom is going to IKEA, somewhere you've never stepped foot in.\n You've entered the parking lot and see a giant, dark blue box with the name IKEA on it.\n Before you and your mom enter the store, your mom tells you to stay close to her because the place\n is easy to get lost and separated in. You nod but you didn't really listen to what she said.\n In this game, you will explore IKEA, but also attempt to find your mom after separation.\n Use the arrow keys for navigating around the games you will encounter. ", width/2, height/2 -50);
  nextButton.pos = {x: width/2, y: height/2 + 100}; 
  fill(0);
  nextButton.text = ("NEXT");
}

function showFirstMaze() {
  background(animalRoom);
  nextButton.pos = {x: -100, y: -100}; 

  //Create player sprite
  player = new Sprite(550, 50, 40, 40);
  player.rotation.lock = 'true';


  
  //Create the maze
  walls = new Group();
  walls.collider = 's'; 
  walls.color = '#3a7ebf';

  new walls.Sprite(260, 10, 500, 5,);
  new walls.Sprite(10, height/2, 5, height - 15);  
  new walls.Sprite(150, 60, 5, 100);
  new walls.Sprite(330, 100, 5, 90);
  new walls.Sprite(width/2 + 35, 390, 525, 5);
  new walls.Sprite(50, 300, 75, 5); 
  new walls.Sprite(440, 146, 310, 5);
  new walls.Sprite(440, 250, 310, 5);
  new walls.Sprite(285, 198, 5, 109);
  new walls.Sprite(185, 332, 5, 109);
  new walls.Sprite(190, 197, 185, 5);
  new walls.Sprite(595, 200, 5, 380);
  // Draw start and end text
  fill(0);
  textSize(20);
  text('Start', 530, 20);
  text('End', 45, 395);

  //Player cannot go above maze
  if (player.y < 10) {
    player.y = 10;    
  }
}


function showStory2 () {
  player.pos = {x: -100, y: -100};  
  
  // Set background color
  background('#0057AD');

  // Draw the IKEA circle
  fill('#FBDA0C');
  ellipse(ikeaCircle.x, ikeaCircle.y, ikeaCircle.width, ikeaCircle.height);

  textFont('Times New Roman Italic', 14);
  fill('#0057AD');
  text("Oh no! You've gotten lost while shopping with your mom in IKEA! Though, you\n don't mind considering you've just gone through the fabulous room of stuffed animals.\n You almost consider grabbing all of them so you can take them to your mom so she can\n buy them. You're having a lot of fun, oblivous to the panic you've caused your mom to feel.\n Next up is the art supply and art reference room. ", width/2, height/2 -50);

  nextButton2.pos = {x: width/2, y: height/2 + 100};
  
}
/*
function showSecondMaze() {
  background(artRoom);
  nextButton2.pos = {x: -100, y: -100};

  //Create player sprite
  player2 = new Sprite(550, 50, 40, 40);
  player2.rotation.lock = 'true';

  //Create the maze
  walls = new Group();
  walls.collider = 's'; 
  walls.color = 'white';

  new walls.Sprite(260, 10, 500, 5,);
  new walls.Sprite(10, height/2, 5, height - 15);  
  new walls.Sprite(150, 60, 5, 100);
  new walls.Sprite(330, 100, 5, 90);
  new walls.Sprite(width/2 + 35, 390, 525, 5);
  new walls.Sprite(50, 300, 75, 5); 
  new walls.Sprite(440, 146, 310, 5);
  new walls.Sprite(440, 250, 310, 5);
  new walls.Sprite(285, 198, 5, 109);
  new walls.Sprite(185, 332, 5, 109);
  new walls.Sprite(190, 197, 185, 5);
  new walls.Sprite(595, 200, 5, 380);

  //Player cannot go above maze
  if (player.y < 10) {
    player.y = 10;    
  }
}
  */