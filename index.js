const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

// Canvas Size
canvas.width = window.innerWidth
canvas.height = window.innerHeight

const gravity = 0.5

// Player Creation
class Player {
    constructor() {
        this.position = {
            x: 100,
            y: 100
        }
        // Pushing the Player Down using Velocity
        this.velocity = {
            x: 0,
            y: 0 // Pushes the Player Down
        }

        this.width = 30
        this.height = 30
    }
    draw() {
        c.fillStyle = 'red'
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }

    // Update Player Position
    update() {
        this.draw()
        this.position.x += this.velocity.x
        this.position.y += this.velocity.y
        if (this.position.y + this.height + this.velocity.y <= canvas.height) { // Prevents the Player from Falling Below the Canvas
            this.velocity.y += gravity // acceleration of gravity, increases the velocity of the player downwards
        } else {
            this.velocity.y = 0 // Stops the Player from Falling Below the Canvas
        }
    }
}

// Platform Creation
class Platform {
    constructor() {
        this.position = {
            x:200,
            y:100
        }
        this.width = 200
        this.height = 20
    }
    draw() {
        c.fillStyle = 'blue'
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
}

// Player Instance
const player = new Player()
// Platform Instance
const platform = new Platform()

const keys = {
    right: {
        pressed: false  
    },
    left: {
        pressed: false
    }
}             

// Animation Loop
function animate() {
    requestAnimationFrame(animate)
    c.clearRect(0, 0, canvas.width, canvas.height)
    player.update()
    platform.draw()

    if (keys.right.pressed) {
        player.velocity.x = 5
    } else if (keys.left.pressed) {
        player.velocity.x = -5
    } else {
        player.velocity.x = 0
    }
}

animate()

// Keyboard Input - keydown
window.addEventListener('keydown', (event) => {
    switch (event.code) {
        case 'ArrowLeft':
        case 'KeyA':
            console.log('left')
            keys.left.pressed = true
            break

        case 'ArrowDown':
        case 'KeyS':
            console.log('down')
            break

        case 'ArrowRight':
        case 'KeyD':
            console.log('right')
            keys.right.pressed = true
            break

        case 'ArrowUp':
        case 'KeyW':
            console.log('up')
            player.velocity.y -= 20 // Jumping Mechanic
            break
    }
})

// Keyboard Input - keyup event to stop movement when keys are released
window.addEventListener('keyup', (event) => {
    switch (event.code) {
        case 'ArrowLeft':
        case 'KeyA':
            console.log('left')
            keys.left.pressed = false
            break

        case 'ArrowDown':
        case 'KeyS':
            console.log('down')
            break

        case 'ArrowRight':
        case 'KeyD':
            console.log('right')
            keys.right.pressed = false
            break

        case 'ArrowUp':
        case 'KeyW':
            console.log('up')
            break
    }
})