const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 600;

// Image objects
const boyImage = new Image();
const buyCoinImage = new Image();
const sellCoinImage = new Image();
const specialCoinImage = new Image();

// Set image sources (Ensure the paths are correct)
boyImage.src = "boy.png"; // Replace with correct path
buyCoinImage.src = "buyCoin.png"; // Replace with correct path
sellCoinImage.src = "sellCoin.png"; // Replace with correct path
specialCoinImage.src = "specialCoin.png"; // Replace with correct path

// Wait for images to load before starting the game
let imagesLoaded = 0;
const totalImages = 4; // Total number of images

// Check if all images are loaded
function checkImagesLoaded() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        startGame();
    }
}

// Add event listeners for image load
boyImage.onload = checkImagesLoaded;
buyCoinImage.onload = checkImagesLoaded;
sellCoinImage.onload = checkImagesLoaded;
specialCoinImage.onload = checkImagesLoaded;

// Boy object
let boy = {
    x: 50,
    y: canvas.height - 60,
    width: 50,
    height: 90,
    speed: 5,
    jumpSpeed: 5,
    gravity: 2,
    jumpHeight: 0,
    isJumping: false,
};

// Coin objects
let coins = [];
let score = 0;
let sellCoinCount = 0; // Track the number of "sell" coins collected

const buyCoin = {
    width: 50,
    height: 50,
};

const sellCoin = {
    width: 50,
    height: 50,
};

const specialCoin = {
    width: 30,
    height: 30,
};

// Create coins
function createCoin(type) {
    let coin = {
        x: canvas.width + 50,
        y: Math.random() * (canvas.height - 100),
        type: type,
        width: type === "buy" ? buyCoin.width : sellCoin.width,
        height: type === "buy" ? buyCoin.height : sellCoin.height,
    };
    coins.push(coin);
}

function createSpecialCoin() {
    let coin = {
        x: canvas.width + 50,
        y: Math.random() * (canvas.height - 100),
        type: "special",
        width: specialCoin.width,
        height: specialCoin.height,
    };
    coins.push(coin);
}

// Draw boy using the loaded image
function drawBoy() {
    ctx.drawImage(boyImage, boy.x, boy.y - boy.jumpHeight, boy.width, boy.height);
}

// Draw coins using their respective images
function drawCoins() {
    for (let i = 0; i < coins.length; i++) {
        if (coins[i].type === "buy") {
            ctx.drawImage(buyCoinImage, coins[i].x, coins[i].y, coins[i].width, coins[i].height);
        } else if (coins[i].type === "sell") {
            ctx.drawImage(sellCoinImage, coins[i].x, coins[i].y, coins[i].width, coins[i].height);
        } else if (coins[i].type === "special") {
            ctx.drawImage(specialCoinImage, coins[i].x, coins[i].y, coins[i].width, coins[i].height);
        }
    }
}

function moveCoins() {
    for (let i = 0; i < coins.length; i++) {
        coins[i].x -= 3;
        if (coins[i].x + coins[i].width < 0) {
            coins.splice(i, 1);
            i--;
        }
    }
}

// Modify the checkCoinCollision function to track "sell" coin collection
function checkCoinCollision() {
    for (let i = 0; i < coins.length; i++) {
        if (
            boy.x < coins[i].x + coins[i].width &&
            boy.x + boy.width > coins[i].x &&
            boy.y - boy.jumpHeight < coins[i].y + coins[i].height &&
            boy.y - boy.jumpHeight + boy.height > coins[i].y
        ) {
            if (coins[i].type === "buy") {
                score += 10;
            } else if (coins[i].type === "sell") {
                score -= 10;
                sellCoinCount++; // Increase sell coin count
            } else if (coins[i].type === "special") {
                score += 50; // Special coin gives 50 points
            }
            coins.splice(i, 1);
            i--;
        }
    }
}

// Jump logic
function jump() {
    if (boy.isJumping) {
        boy.jumpHeight += boy.jumpSpeed; // Move up
    } else {
        if (boy.jumpHeight > 0) {
            boy.jumpHeight -= boy.gravity; // Gravity pulls down
        }
    }
}

// Draw score on the canvas
function drawScore() {
    ctx.fillStyle = "black";
    ctx.font = "30px Arial";
    ctx.fillText("Score: " + score, 20, 40); // Position of the score on the screen
}

// Game Over function
function gameOver() {
    // Stop the game loop
    cancelAnimationFrame(gameLoop);

    // Show Game Over screen
    document.getElementById("gameOver").style.display = "block";
    document.getElementById("finalScore").innerText = score; // Display the final score

    // Show the restart button
    document.getElementById("newGameBtn").addEventListener("click", () => {
        // Reset the game
        document.getElementById("gameOver").style.display = "none";
        startGame(); // Start a new game
        sellCoinCount = 0; // Reset sell coin count
    });
}

// Modify the game loop to check for Game Over conditions
function gameLoop() {
    if (boy.y > canvas.height || boy.y < 0) {
        gameOver(); // Game over if the boy goes out of bounds
        return;
    }

    if (sellCoinCount >= 10) {
        gameOver(); // Game over if 10 "sell" coins are collected
        return;
    }

    if (Math.random() < 0.02) {
        createCoin(Math.random() < 0.5 ? "buy" : "sell");
    }
    if (Math.random() < 0.0004) {
        createSpecialCoin();
    }
    drawGame();
    requestAnimationFrame(gameLoop); // Continue the game loop
}

// Draw everything in the game
function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas
    drawBoy();
    drawCoins();
    moveCoins();
    checkCoinCollision();
    jump();
    drawScore(); // Call to draw the score
}

// Start the game
function startGame() {
    score = 0; // Reset score
    coins = [];
    gameLoop(); // Start the game loop after all variables are reset
}

// Event listener for spacebar (jumping)
document.addEventListener("keydown", (e) => {
    if (e.key === " ") {
        boy.isJumping = true; // Start jumping if spacebar is pressed
    }
});

// Event listener for when spacebar is released (gravity starts applying)
document.addEventListener("keyup", (e) => {
    if (e.key === " ") {
        boy.isJumping = false; // Stop jumping when spacebar is released
    }
});

// Start the game once all images are loaded
function checkImagesLoaded() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        startGame();
    }
}
