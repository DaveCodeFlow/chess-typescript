
const colors: [string, string] = ["white", "black"];
const players: [string, string] = ["Player 1", "Player 2"];
const timeControl: [number, number] = [15, 0]; // 15 minutes for each player
const gender: [string, string] = ["male", "female"];
const color: [string, string] = ["white", "black"];
const level: [string, string, string] = ["beginner", "intermediate", "advanced"];


const player1: object = {
    name: "Player 1",
    color: "white",
    age: 30,
    gender: "male",
    level: "intermediate",
}

const player2: object = {
    name: "Player 2",
    color: "black",
    age: 25,
    gender: "female",
    level: "beginner",
}

//Starting positions of chess pieces for white and black
const whitePawn: object = {
    type: "pawn",
    color: "white",
    position: "a2"
}

const whiteRook: object = {
    type: "rook",
    color: "white",
    position: "a1"
}

const whiteKnight: object = {
    type: "knight",
    color: "white",
    position: "b1"
}   

const whiteBishop: object = {
    type: "bishop",
    color: "white",
    position: "c1"
}

const whiteQueen: object = {
    type: "queen",
    color: "white",
    position: "d1"
}

const whiteKing: object = {
    type: "king",
    color: "white",
    position: "e1"
}   

const chessPieces: object[] = [whitePawn, whiteRook, whiteKnight, whiteBishop, whiteQueen, whiteKing];

console.log(chessPieces);

console.log(colors);
console.log(players);
console.log(timeControl);   

const blackPawn: object = {
    type: "pawn",
    color: "black",
    position: "a7"
}

const blackRook: object = {
    type: "rook",
    color: "black",
    position: "a8"
}

const blackKnight: object = {
    type: "knight",
    color: "black",
    position: "b8"
}   

const blackBishop: object = {
    type: "bishop",
    color: "black",
    position: "c8"
}

const blackQueen: object = {
    type: "queen",
    color: "black",
    position: "d8"
}

const blackKing: object = {
    type: "king",
    color: "black",
    position: "e8"
}   
