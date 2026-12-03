/*
Name: Alhan Walli 
Date Created: 17th February 2025
Purpose: Javascript code for the memory game, all buttons, DOM elements 
and functions.
*/

window.addEventListener("load", function(event) {

/* Retriving Important DOM Elements and Classes*/
    let playButton = document.querySelector(".play-btn");
    let helpButton = document.querySelector(".help-btn");
    let exitButton = document.getElementById("gameOverExit");
    let backButtonForm = document.getElementById("backform");
    let backButtonHelp = document.getElementById("backhelp")
    let titleoverlay = document.getElementById("overlay1");
    let helpoverlay = document.getElementById("overlay2");
    let form = document.querySelector(".form");
    let colorInput = document.getElementById("color");
    let colorPreview = document.getElementById("colorPreview");
    let nameWarning = document.getElementById("nameWarning");
    let nameInput = document.getElementById("name");
    let submitButton = document.querySelector(".submit-btn");
    let ageInput = document.getElementById("age");
    let ageWarning = document.getElementById("ageWarning");
    let gameover = document.getElementById("gameOverOverlay");
    let gameovermessage = document.getElementById("gameOverMessage");
    let tryagainbutton = document.getElementById("gameOverTryAgain");
    let gameContainer = document.getElementById("gameContainer");
    let welcomeMessage = document.getElementById("welcomeMessage");
    let memoryGame = document.getElementById("memoryGame");
    let attempts = document.getElementById("attempts");
    let score = document.getElementById("score");
    let gamewin = document.getElementById("gameWinOverlay");
    let endMessage = document.getElementById("gameWinMessage");
    let tryagainwin = document.getElementById("gameWinTryAgain");
    let exitwin = document.getElementById("gameWinExit");
    let harderbutton = document.getElementById("harderTryAgainButton");

/* All Buttons*/
    playButton.addEventListener("click", function(event) {
        titleoverlay.style.display = "none"; 
        form.style.display = "block"; 
        helpButton.style.display ="none";
    });

    backButtonForm.addEventListener("click", function(event) {
        form.style.display = "none"; 
        titleoverlay.style.display = "block"; 
        helpButton.style.display ="block";
    });
    
    backButtonHelp.addEventListener("click", function(event) {
        helpoverlay.style.display = "none";
        helpButton.style.display = "block";
        if (wasGameOpen) {
            gameContainer.style.display = "block";
        } else {
            titleoverlay.style.display = "block";
        }
    });

    let wasGameOpen = false; //checks if game is open or not to help the back button
    helpButton.addEventListener("click", function(event) {
        titleoverlay.style.display = "none";
        helpoverlay.style.display = "block";
        helpButton.style.display = "none";  
        if (gameContainer.style.display === "block") {
            gameContainer.style.display = "none";
            wasGameOpen = true;
        } else {
            wasGameOpen = false;
        }
    });

    submitButton.addEventListener("click", function(event) {
        let playerName = nameInput.value;
        let playerColor = colorInput.value;
        form.style.display = "none";
        helpButton.style.display ="block";
        startGame(playerName, playerColor); //Starts Game and carries onwards chosen Color and Name
    });

    exitButton.addEventListener("click", function(event) {
        gameover.style.display = "none";
        titleoverlay.style.display = "block";
        exitReset();
    });

    tryagainbutton.addEventListener("click", function(event) {
        gameContainer.style.display = "block";
        gameover.style.display="none";
        resetGame();
    });

    tryagainwin.addEventListener("click", function(event) {
        gameContainer.style.display = "block";
        gamewin.style.display = "none";
        resetGame();
    })

    exitwin.addEventListener("click", function(event) {
        titleoverlay.style.display = "block";
        gamewin.style.display = "none";
        exitReset();
    })

    /* The following button resets the game with 10 less attemptts*/
    harderbutton.addEventListener("click", function(event){
        gamewin.style.display = "none";
        gameContainer.style.display = "block";
        currentlevel = 1;
        score.innerText = "Score: 0"; 
        matchedPairs = 0;
        maxattempts = maxattempts - 10;
        attemptsleft = maxattempts; 
        welcomeMessage.innerHTML = `🎉 Welcome Back, <span style="color:${playerColor};">${playerName} !</span> Looking for a Challenge? 
        <br> Try these levels with 10 less attempts! <br> But beware, losing will restart the entire Game!`;
        generateGameGrid(4, 4);
    })

/* Input Listeners for the Form*/
    colorInput.addEventListener("input", function(event) {
        let colorchosen = colorInput.value;
        console.log(colorchosen);
        colorPreview.style.backgroundColor = colorchosen; //Changes the box to chosen color
    });

    nameInput.addEventListener("input", validName);

    ageInput.addEventListener("input", validAge);

/* Form Page Functions*/
    /**
    * Validates if the name input is correct.
    * Displays warnings if the name is too short, too long, or contains invalid characters.
    */
    function validName () {
        let namepattern = /^[A-Za-z\s]+$/;
        let isvalid = true;
        if (nameInput.value.length < 2) {
            nameWarning.innerHTML = "Name must be at least 2 characters.";
            isvalid = false;
        } else if (nameInput.value.length > 20) {
            nameWarning.innerHTML = "Name must be no more than 20 characters.";
            isvalid = false;
        } else if (!namepattern.test(nameInput.value)) {
            nameWarning.innerHTML = "Only letters and spaces allowed.";
            isvalid = false;
        }
        if (!isvalid) {
            nameWarning.style.display = "block";
            nameInput.style.borderColor = "orangered";
            nameInput.style.outlineColor = "orangered";
        } else {
            nameWarning.style.display = "none";
            nameInput.style.borderColor = "";
            nameInput.style.outlineColor = "";
        }

        validform(); //Calls validform function for submit button

        }
        
    /**
    * Validates the age input field to ensure a valid number is entered.
    * Displays warnings if the input is empty, too low, or too high.
    */
    function validAge () {
        let ageValue = Number(ageInput.value);
        let agevalid = true;
        if (ageValue <= 0) {
            ageWarning.innerHTML = "Age must be greater than 0";
            agevalid = false;
        } else if (ageValue > 100) {
            ageWarning.innerHTML = "Age cannot be greater than 100";
            agevalid = false;
        } else if (ageInput.value === "") {
            agevalid = false;
            ageWarning.innerHTML = "Age is required.";
        }

        if (!agevalid) {
            ageWarning.style.display = "block";
            ageInput.style.borderColor = "orangered";
            ageInput.style.outlineColor = "orangered";
        } else {
            ageWarning.style.display = "none";
            ageInput.style.borderColor = "";
            ageInput.style.outlineColor = "";
        }

        validform(); //Calls validform function for submit button
    }

    /**
     * Enables or disables the submit button based on form validity.
    */
    function validform () {
        let isAgeFilled = ageInput.value !== ""; 
        submitButton.disabled = !(nameWarning.style.display === "none" && 
        ageWarning.style.display === "none" && isAgeFilled);
    }

/* Main Game Script*/
    /* Global/State Variables needed for the Game*/
    let currentlevel = 1;
    let playerName = "";
    let playerColor = "";
    let matchedPairs = 0;
    let maxattempts = 20; 
    let attemptsleft = maxattempts; 
    let totalscore = 0;

    /**
    * Starts the game by initializing the player's name, color, and generating the game grid.
    * @param {string} name - The player's name.
    * @param {string} color - The player's chosen color.
    */
    function startGame(name, color) {
        playerName = name;
        playerColor = color;
        welcomeMessage.innerHTML = `🎉 Welcome, <span style="color:${playerColor};">${playerName} !</span> Ready to play?`;
        gameContainer.style.display = "block";
        currentlevel = 1;
        generateGameGrid(4, 4);
    }

    /**
    * Shuffles an array using Fisher-Yates shuffle algorithm.
    * @param {Array} array - The array to shuffle.
    * @returns {Array} - The shuffled array.
    */
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    /**
    * Generates the game grid by creating card elements and assigning shuffled images.
    * @param {number} rows - The number of rows in the grid.
    * @param {number} cols - The number of columns in the grid.
    */
    function generateGameGrid(rows, cols) {
        memoryGame.innerHTML = "";
        if (rows === 4 && cols === 4) { //Adds attributes according to the level (for mediaqueries and css)
            memoryGame.setAttribute("data-level", "1"); // Level 1
        } else if (rows === 5 && cols === 5) {
            memoryGame.setAttribute("data-level", "2"); // Level 2
        } else if (rows === 6 && cols === 6) {
            memoryGame.setAttribute("data-level", "3"); // Level 3
        }        
        /*The follwing code creates the total number of pairs needed*/
        let totalPairs;
        if (rows === 5 && cols === 5) {
            totalPairs = 12; // 12 pairs + 1 free tile for 5x5 grid
        } else {
            totalPairs = (rows * cols) / 2; // Normal calculation for even grids
        }

        /*The following assigns the relevant number of images needed per level to an Array */
        let images = [];

        if (rows == 4 && cols == 4) {
            for (let i = 1; i <= 8; i++) {
                images.push(`img${i}.png`, `img${i}.png`);
            }
        } else if (rows == 5 && cols == 5) {
            for (let i = 1; i <= 12; i++) {
                images.push(`img${i}.png`, `img${i}.png`);
            }
            images.push("free.png"); // Adds a free icon
        } else if (rows == 6 && cols == 6) {
            for (let i = 1; i <= 18; i++) {
                images.push(`img${i}.png`,`img${i}.png`);
            }
        }
        
        /*Uses shuffle function to randomize the order of images*/
        images = shuffleArray(images); 

        /*Array for the flipped set and code to keep attempts left between levels*/
        let flippedCards = []; 
        if (typeof attemptsleft === "undefined") {
            attemptsleft = maxattempts; 
        }

        attempts.innerHTML = `Attempts Left: ${attemptsleft}`;

        /*The following loop is run as many times as cards needed to generate the game board*/
        for (let i = 0; i < rows * cols; i++) {
            /* Creates a <div> tag for each card and adds the card class from the CSS to each div.*/
            let card = document.createElement("div");
            card.classList.add("card");
            /* Creates a <div> tag for the front of each card and adds the front class and changes the text 
            of the front of each card to ?*/
            let frontFace = document.createElement("div");
            frontFace.classList.add("front");
            frontFace.innerHTML = "?"; 
            /* Creates a <div> tag for the back of each card, adds the back class to each card, and 
            makes the background of the back of each card selected from the shuffled array*/
            let backFace = document.createElement("div");
            backFace.classList.add("back");
            /*Checks if the image array includes the free image and assigns the relevant image and classes */
            if (images[i] == "free.png") {
                backFace.style.backgroundImage = `url(images/free.png)`;
                card.classList.add("free");
                card.classList.add("flipped");
            } else {
                backFace.style.backgroundImage = `url(images/${images[i]})`;
            }
        
            backFace.style.backgroundSize = "cover";
            backFace.style.backgroundPosition = "center";
            /* The front face and back space divs are added in each card div*/
            card.appendChild(frontFace);
            card.appendChild(backFace);
            /* Each card is added onto the gameboard div*/
            memoryGame.appendChild(card);

            /*Add click event for flipping cards*/
            if (!card.classList.contains("free")){  //Makes free card unclickable
                card.addEventListener("click", function() {
                    /* Checks if the flipped cards list contains less than 2 cards and does not allow for 
                    the same card to be flipped twice*/
                    if (flippedCards.length < 2 && !card.classList.contains("flipped") && attemptsleft > 0) {
                        /* If above conditions are true adds the flipped class to the card and adds the 
                        flipped card to the list*/
                        card.classList.add("flipped");
                        flippedCards.push({ element: card, image: images[i] });
                        /* If exactly 2 cards are flipped then call the function to check if they are the 
                        same card*/
                        if (flippedCards.length === 2) {
                            checkMatch(flippedCards);
                        }
                    }
                });
            }
        }

        /**
        * Checks if two flipped cards match and updates the game state accordingly.
        * @param {Array} cards - Array containing the two flipped card elements.
        */
        function checkMatch(cards) {
            let [card1, card2] = cards;
            /* If the imgaes of both cards match then the matched pairs number increases and score is updated*/
            if (card1.image === card2.image) {
                matchedPairs++;
                totalscore++;
                updateScore();
                flippedCards = []; 

                /* if the flipped cards are a match it checks if the matched pairs is the same as total pairs and
                calls on the next level function*/
                if (matchedPairs === totalPairs) {
                    setTimeout(() => {
                        nextlevel();
                    } , 500);
                }

            /* If cards dont match, a 1 second timer is set and the flipped classes are removed and attempts left is updated*/
            } else {
                setTimeout(() => {
                    card1.element.classList.remove("flipped");
                    card2.element.classList.remove("flipped");
                    flippedCards = [];
                }, 1000);
                attemptsleft--;

            }
            attempts.innerHTML = `Attempts Left: ${attemptsleft}`;
            /*If no attempts left lose screen is displayed with personalized message */
            if (attemptsleft === 0) {
                setTimeout(() => {
                    gameover.style.display = "block"; 
                    gameContainer.style.display = "none";
                    gameovermessage.innerHTML = `Try again, ${playerName}! You matched ${totalscore} pairs correctly.`;
                }, 500);
            }

        }
        /**
        * Updates the score display based on the total matched pairs.
        */
        function updateScore() {
            score.innerHTML = `Score: ${totalscore}`;
        }
    }

    /**
    * Moves the game to the next level, increasing difficulty.
    */
    function nextlevel() {
        currentlevel++;
        if (currentlevel == 2) {
            welcomeMessage.innerHTML = `🎉 Amazing, <span style="color:${playerColor};">${playerName}</span>!  
            You're now on <span style="color:${playerColor};">Level 2</span>! Keep going! 🚀`; //Level 2 Message
            matchedPairs = 0; //Reset Matched Pairs
            generateGameGrid(5,5); //Calls on new generate grid function
        } else if (currentlevel == 3) {
            welcomeMessage.innerHTML = `🎉 Awesome, <span style="color:${playerColor};">${playerName}</span>! 
            You're now on <span style="color:${playerColor};">Level 3</span>! Final Level!`;
            matchedPairs = 0;
            generateGameGrid(6,6);
        } else if (currentlevel == 4) { //When player has passed all 3 levels
            gamewin.style.display = "block"; //Shows win screen
            gameContainer.style.display = "none";
            helpButton.style.display ="none";
            endMessage.innerHTML = `Legendary, <span style="color:${playerColor};">${playerName}!</span> 
            You matched <span style="color:${playerColor};">${totalscore}</span> Pairs! You completed all
            the tough 3 levels with only <span style="color:${playerColor};">${attemptsleft}</span> attempts to spare!`;
        }
    }

    /**
    * Resets the game state and UI to the initial configuration.
    */
    function resetGame () { 
        currentlevel = 1;
        score.innerText = "Score: 0"; 
        matchedPairs = 0;
        maxattempts = 100;
        attemptsleft = maxattempts; 
        welcomeMessage.innerHTML = `🎉 Welcome, <span style="color:${playerColor};">${playerName} !</span> Ready to play?`;
        generateGameGrid(4, 4);
    }

    /**
    * Resets the game when the exit button is clicked, without displaying the game screen.
    */
    function exitReset () {
        currentlevel = 1;
        score.innerText = "Score: 0"; 
        matchedPairs = 0;
        maxattempts = 100;
        attemptsleft = maxattempts; 
    }
});
