const grid = document.getElementById("grid")
const message = document.getElementById("message")

let squares = []
let gridData = []
let gameOver = false

// ---------------- CREATE BOARD ----------------
function createBoard() {
    for (let i = 0; i < 16; i++) {
        const square = document.createElement("div")
        grid.appendChild(square)
        squares.push(square)
        gridData.push(0)
    }

    generate()
    generate()
    updateView()
}

// ---------------- UPDATE VIEW ----------------
function updateView() {
    for (let i = 0; i < 16; i++) {
        squares[i].innerHTML = gridData[i] === 0 ? "" : gridData[i]
        squares[i].className = "tile-" + gridData[i]
    }
}

// ---------------- GENERATE ----------------
function generate() {
    let empty = []

    for (let i = 0; i < 16; i++) {
        if (gridData[i] === 0) empty.push(i)
    }

    if (empty.length === 0) return

    let index = empty[Math.floor(Math.random() * empty.length)]
    gridData[index] = 2
}

// ---------------- WIN CHECK ----------------
function checkWin() {
    for (let i = 0; i < 16; i++) {
        if (gridData[i] === 2048) {
            message.innerHTML = "YOU WIN!"
            message.className = "win"
            gameOver = true
            return true
        }
    }
    return false
}

// ---------------- FAIL CHECK ----------------
function checkFail() {

    for (let i = 0; i < 16; i++) {
        if (gridData[i] === 0) return false
    }

    for (let i = 0; i < 16; i++) {

        if (i % 4 !== 3 && gridData[i] === gridData[i + 1]) return false
        if (i < 12 && gridData[i] === gridData[i + 4]) return false
    }

    message.innerHTML = "YOU FAIL!"
    message.className = "fail"
    gameOver = true
    return true
}

// ---------------- MOVE RIGHT ----------------
function moveRight() {
    if (gameOver) return

    for (let i = 0; i < 16; i += 4) {

        let row = [
            gridData[i],
            gridData[i + 1],
            gridData[i + 2],
            gridData[i + 3]
        ]

        let filtered = row.filter(n => n !== 0)

        for (let j = filtered.length - 1; j > 0; j--) {
            if (filtered[j] === filtered[j - 1]) {
                filtered[j] *= 2
                filtered[j - 1] = 0
            }
        }

        filtered = filtered.filter(n => n !== 0)
        let newRow = Array(4 - filtered.length).fill(0).concat(filtered)

        for (let j = 0; j < 4; j++) {
            gridData[i + j] = newRow[j]
        }
    }

    generate()
    updateView()
    checkWin()
    checkFail()
}

// ---------------- MOVE LEFT ----------------
function moveLeft() {
    if (gameOver) return

    for (let i = 0; i < 16; i += 4) {

        let row = [
            gridData[i],
            gridData[i + 1],
            gridData[i + 2],
            gridData[i + 3]
        ]

        let filtered = row.filter(n => n !== 0)

        for (let j = 0; j < filtered.length - 1; j++) {
            if (filtered[j] === filtered[j + 1]) {
                filtered[j] *= 2
                filtered[j + 1] = 0
            }
        }

        filtered = filtered.filter(n => n !== 0)
        let newRow = filtered.concat(Array(4 - filtered.length).fill(0))

        for (let j = 0; j < 4; j++) {
            gridData[i + j] = newRow[j]
        }
    }

    generate()
    updateView()
    checkWin()
    checkFail()
}

// ---------------- MOVE UP ----------------
function moveUp() {
    if (gameOver) return

    for (let i = 0; i < 4; i++) {

        let column = [
            gridData[i],
            gridData[i + 4],
            gridData[i + 8],
            gridData[i + 12]
        ]

        let filtered = column.filter(n => n !== 0)

        for (let j = 0; j < filtered.length - 1; j++) {
            if (filtered[j] === filtered[j + 1]) {
                filtered[j] *= 2
                filtered[j + 1] = 0
            }
        }

        filtered = filtered.filter(n => n !== 0)
        let newColumn = filtered.concat(Array(4 - filtered.length).fill(0))

        for (let j = 0; j < 4; j++) {
            gridData[i + j * 4] = newColumn[j]
        }
    }

    generate()
    updateView()
    checkWin()
    checkFail()
}

// ---------------- MOVE DOWN ----------------
function moveDown() {
    if (gameOver) return

    for (let i = 0; i < 4; i++) {

        let column = [
            gridData[i],
            gridData[i + 4],
            gridData[i + 8],
            gridData[i + 12]
        ]

        let filtered = column.filter(n => n !== 0)

        for (let j = filtered.length - 1; j > 0; j--) {
            if (filtered[j] === filtered[j - 1]) {
                filtered[j] *= 2
                filtered[j - 1] = 0
            }
        }

        filtered = filtered.filter(n => n !== 0)
        let newColumn = Array(4 - filtered.length).fill(0).concat(filtered)

        for (let j = 0; j < 4; j++) {
            gridData[i + j * 4] = newColumn[j]
        }
    }

    generate()
    updateView()
    checkWin()
    checkFail()
}

// ---------------- CONTROLS ----------------
document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") moveRight()
    else if (e.key === "ArrowLeft") moveLeft()
    else if (e.key === "ArrowUp") moveUp()
    else if (e.key === "ArrowDown") moveDown()

})

// ---------------- START ----------------
createBoard()