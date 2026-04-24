// moved movement from .css to .js for better control.  I couldnt time the sound to the bounce so I had to recode it to make it work here instead
// sets the original movement direction
let direction = 1;
// this helps track the position on the screen
let position = 0;
// helps allow control (start and stop) of the movement
let interval;
// on/off switch for movement, starting in the off position
let isMoving = false;

// function to start the movement of the image
function startMove() {
    // plays the sound when the button is pressed
    playClick();
    if (isMoving) {
        return;
    }
// tags the image
    let img = document.getElementById("moveImage");
// tags the sound
    let sound = document.getElementById("bounceSound");
// on/off switch, set to on
    isMoving = true;
// allows the movement to run non stop until it is told to stop
    interval = setInterval(function() {
        position += 5 * direction;
// sets the movement speed and distance
        if (position >= 300 && direction === 1) {
            position = 300;
            direction = -1;
            img.style.left = position + "px";
            // plays sound when the movement changes direction(left)
            playSound(sound);
        }
        // sets the movement speed and direction (right)
        else if (position <= -300 && direction === -1) {
            position = -300;
            direction = 1;
            img.style.left = position + "px";
            // plays sound when it changes direction
            playSound(sound);
        }
        // this runs the image until it hit the next "wall"
        else {
            img.style.left = position + "px";
        }
// 20 is in ms, this is the speed
    }, 20);
}
// function to stop the movement
function stopMove() {
    // plays sound when button pressed
playClick();
// tags the sound
    let sound = document.getElementById("bounceSound");
// instruction to stop the movement
    clearInterval(interval);
    isMoving = false;
// stops the sound of the movement change.  since the change movement sound is timed and not actually connected to the change in motion it needs to be triggered to stop or it will run even when the image is not
    sound.pause();
    sound.currentTime = 0;
}
// function directing to play sound when changing direction, set at .5
function playSound(sound) {
    // stops sound if it is playing
    sound.pause();
    // starts playback at specific time
    sound.currentTime = .5;
    // starts playing
    sound.play();
}
// function directing to play sound on clicking the buttons
function playClick() {
    // links to the clickSound from HTML
    let click = document.getElementById("clickSound");
    // stops sound if playing
    click.pause();
    // plays sound at beginning
    click.currentTime = 0;
    // starts playing
    click.play();
}
// function to for dark mode or not
function toggleDark() {
    // lets the css reformat the body as directed
    document.body.classList.toggle("dark-mode");
    // grabs the darkBtn from HTML
    let btn = document.getElementById("darkBtn");
    // changes button appearence based on mode
    if (document.body.classList.contains("dark-mode")) {
        btn.textContent = "Light Mode";
    } else {
        btn.textContent = "Dark Mode";
    }
}
// function to verify age, under 18 no access
function verifyAge() {
    // gives input field to ender dob 
    let dobInput = document.getElementById("gateDob").value;
    // blocks the code from running unless the right info is entered
    if (!dobInput) {
        document.getElementById("gateMessage").innerHTML = "Please enter your date of birth";
        return;
    }
    // grab todays date
    let today = new Date();
    // grabs the user entered info
    let dob = new Date(dobInput);
    // subtracts today from dob to find age in years
    let age = today.getFullYear() - dob.getFullYear();
    // this section not only checks the years as a whole but also the month and day, to ensure if someone is 17 and their birthday is this year they still can not access
    if (
        today.getMonth() < dob.getMonth() ||
        (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
    ) {
        age--;
    }
    // if the age is 18 or more access is granted
    if (age >= 18) {
        // sound on success
        playSuccess();
        // allow access
        document.getElementById("ageGate").style.display = "none";

        // if the age is less than 18 blocks access
    } else {
        // fail sound
        playFail();
        // block access
        document.getElementById("gateMessage").innerHTML = "You must be 18+ to enter";
    }
    // adds a function for a success sound
}
function playSuccess() {
    // grabs the sound from html
    let sound = document.getElementById("woohooSound");
    // stops sound if playing
    sound.pause();
    // begins at the start
    sound.currentTime = 0;
    // plays the sound
    sound.play();
}
// adds a function to play a fail sound
function playFail() {
    // grabs the negative sound from html
    let sound = document.getElementById("negativeSound");
    // stop sound if playing
    sound.pause();
    // plays sound from start
    sound.currentTime = 0;
    // plays sound
    sound.play();
}