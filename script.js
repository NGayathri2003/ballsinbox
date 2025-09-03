// Game state
let gameState = {
    boxes: {
        A: { count: 0, color: 'violet', name: 'Violet' },
        B: { count: 0, color: 'orange', name: 'Orange' },
        C: { count: 0, color: 'green', name: 'Green' },
        D: { count: 0, color: 'white', name: 'White' }
    },
    initialValue: 0,
    isInitialized: false
};

// Initialize boxes with user input
function initializeBoxes() {
    const initialInput = document.getElementById('initialValue');
    const initialValue = parseInt(initialInput.value);
    
    if (!initialValue || initialValue < 1) {
        alert('Please enter a valid initial value (minimum 1)');
        return;
    }
    
    gameState.initialValue = initialValue;
    gameState.isInitialized = true;
    
    // Set boxes with twice the number based on order
    gameState.boxes.A.count = initialValue;          // 1st box: initial value
    gameState.boxes.B.count = initialValue * 2;      // 2nd box: 2x initial
    gameState.boxes.C.count = initialValue * 4;      // 3rd box: 4x initial  
    gameState.boxes.D.count = initialValue * 8;      // 4th box: 8x initial
    
    updateDisplay();
    logAction(`Game initialized with initial value: ${initialValue}`);
    logAction(`Box A: ${gameState.boxes.A.count} violet balls, Box B: ${gameState.boxes.B.count} orange balls, Box C: ${gameState.boxes.C.count} green balls, Box D: ${gameState.boxes.D.count} white balls`);
    
    // Enable choice buttons
    enableChoiceButtons();
}

// Execute game choices
function executeChoice(choice) {
    if (!gameState.isInitialized) {
        alert('Please initialize the boxes first!');
        return;
    }
    
    const previousState = JSON.parse(JSON.stringify(gameState.boxes));
    
    switch (choice) {
        case 1:
            choice1_DoubleAllBalls();
            break;
        case 2:
            choice2_MoveConsecutiveToLast();
            break;
        case 3:
            choice3_OddToEvenBoxes();
            break;
        default:
            alert('Invalid choice!');
            return;
    }
    
    updateDisplay();
    logChoice(choice, previousState);
}

// Choice 1: Double all balls in each box
function choice1_DoubleAllBalls() {
    Object.keys(gameState.boxes).forEach(box => {
        gameState.boxes[box].count *= 2;
    });
}

// Choice 2: Move consecutive boxes to last box (interpretation: move A,B,C to D)
function choice2_MoveConsecutiveToLast() {
    const totalBalls = gameState.boxes.A.count + gameState.boxes.B.count + gameState.boxes.C.count;
    
    gameState.boxes.A.count = 0;
    gameState.boxes.B.count = 0;
    gameState.boxes.C.count = 0;
    gameState.boxes.D.count += totalBalls;
}

// Choice 3: Move odd numbered boxes (A, C) to even numbered boxes (B, D)
function choice3_OddToEvenBoxes() {
    // Move Box A (odd position 1) to Box B (even position 2)
    gameState.boxes.B.count += gameState.boxes.A.count;
    gameState.boxes.A.count = 0;
    
    // Move Box C (odd position 3) to Box D (even position 4)
    gameState.boxes.D.count += gameState.boxes.C.count;
    gameState.boxes.C.count = 0;
}

// Update display for all boxes
function updateDisplay() {
    Object.keys(gameState.boxes).forEach(boxId => {
        const box = gameState.boxes[boxId];
        updateBoxDisplay(boxId, box.count, box.color);
    });
}

// Update individual box display
function updateBoxDisplay(boxId, count, color) {
    const countElement = document.getElementById(`count${boxId}`);
    const ballsElement = document.getElementById(`balls${boxId}`);
    
    countElement.textContent = count;
    
    // Clear existing balls
    ballsElement.innerHTML = '';
    
    // Add visual balls (limit display for performance)
    const maxDisplayBalls = Math.min(count, 50); // Display max 50 balls
    for (let i = 0; i < maxDisplayBalls; i++) {
        const ball = document.createElement('div');
        ball.className = `ball ${color}`;
        ball.style.animationDelay = `${i * 0.05}s`;
        ballsElement.appendChild(ball);
    }
    
    // Add "..." indicator if more balls than displayed
    if (count > maxDisplayBalls) {
        const moreIndicator = document.createElement('div');
        moreIndicator.textContent = '...';
        moreIndicator.style.fontSize = '1.2rem';
        moreIndicator.style.fontWeight = 'bold';
        moreIndicator.style.alignSelf = 'center';
        ballsElement.appendChild(moreIndicator);
    }
}

// Enable choice buttons after initialization
function enableChoiceButtons() {
    const choiceButtons = document.querySelectorAll('.choice-btn');
    choiceButtons.forEach(btn => {
        btn.disabled = false;
    });
}

// Disable choice buttons
function disableChoiceButtons() {
    const choiceButtons = document.querySelectorAll('.choice-btn');
    choiceButtons.forEach(btn => {
        btn.disabled = true;
    });
}

// Reset game
function resetGame() {
    gameState = {
        boxes: {
            A: { count: 0, color: 'violet', name: 'Violet' },
            B: { count: 0, color: 'orange', name: 'Orange' },
            C: { count: 0, color: 'green', name: 'Green' },
            D: { count: 0, color: 'white', name: 'White' }
        },
        initialValue: 0,
        isInitialized: false
    };
    
    document.getElementById('initialValue').value = '';
    updateDisplay();
    disableChoiceButtons();
    
    const logContent = document.getElementById('logContent');
    logContent.innerHTML = 'Game reset! Set an initial value and initialize the boxes to start playing.';
}

// Logging functions
function logAction(message) {
    const logContent = document.getElementById('logContent');
    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.innerHTML = `<strong>${new Date().toLocaleTimeString()}</strong>: ${message}`;
    
    if (logContent.children.length === 0) {
        logContent.innerHTML = '';
    }
    
    logContent.appendChild(logEntry);
    logContent.scrollTop = logContent.scrollHeight;
}

function logChoice(choice, previousState) {
    const choiceDescriptions = {
        1: 'Choice 1 - Doubled all balls',
        2: 'Choice 2 - Moved consecutive boxes to last box',
        3: 'Choice 3 - Moved odd boxes to even boxes'
    };
    
    logAction(choiceDescriptions[choice]);
    
    // Log current state
    const currentCounts = Object.keys(gameState.boxes).map(box => 
        `Box ${box}: ${gameState.boxes[box].count} ${gameState.boxes[box].name.toLowerCase()} balls`
    ).join(', ');
    
    logAction(`Result - ${currentCounts}`);
}

// Add keyboard support
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.id === 'initialValue') {
        initializeBoxes();
    } else if (e.key >= '1' && e.key <= '3' && gameState.isInitialized) {
        executeChoice(parseInt(e.key));
    }
});

// Initialize display on page load
document.addEventListener('DOMContentLoaded', function() {
    updateDisplay();
    disableChoiceButtons();
});