import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
} from "@mui/material";

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerOne, setIsPlayerOne] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winningLine, setWinningLine] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [playerNames, setPlayerNames] = useState({
    player1: "Player 1",
    player2: "Player 2",
  });
  const [showNameForm, setShowNameForm] = useState(true);
  const [lineStyle, setLineStyle] = useState({ display: "none" });

  // Calculate winning line position
  useEffect(() => {
    if (winningLine.length === 3) {
      const [a, b, c] = winningLine;
      const positions = winningLine.map((index) => ({
        row: Math.floor(index / 3),
        col: index % 3,
      }));

      const boxSize = 80;
      const gapSize = 8;
      const containerPadding = 16;
      const totalSize = boxSize + gapSize;

      const baseStyle = {
        position: "absolute",
        backgroundColor: "#ff1744",
        zIndex: 3,
        display: "block",
        pointerEvents: "none",
        borderRadius: "2px",
      };

      // Horizontal line
      if (positions[0].row === positions[1].row) {
        setLineStyle({
          ...baseStyle,
          height: "6px",
          width: `${boxSize * 3 + gapSize * 2}px`,
          top: `${
            positions[0].row * totalSize + boxSize / 2 + containerPadding
          }px`,
          left: "50%",
          transform: "translateX(-50%)",
        });
      }
      // Vertical line
      else if (positions[0].col === positions[1].col) {
        setLineStyle({
          ...baseStyle,
          width: "6px",
          height: `${boxSize * 3 + gapSize * 2}px`,
          left: `${
            positions[0].col * totalSize + boxSize / 2 + containerPadding
          }px`,
          top: "50%",
          transform: "translateY(-50%)",
        });
      }
      // Diagonal lines
      else {
        const isMainDiagonal = a === 0 && c === 8;
        const containerWidth = boxSize * 3 + gapSize * 2;
        const diagonalLength = Math.sqrt(2 * Math.pow(containerWidth, 2));

        setLineStyle({
          ...baseStyle,
          width: `${diagonalLength}px`,
          height: "6px",
          top: "50%",
          left: "50%",
          transform: isMainDiagonal
            ? "translate(-50%, -50%) rotate(45deg)"
            : "translate(-50%, -50%) rotate(-45deg)",
          transformOrigin: "center center",
        });
      }

      const timeout = setTimeout(() => setOpenDialog(true), 800);
      return () => clearTimeout(timeout);
    } else {
      setLineStyle({ display: "none" });
    }
  }, [winningLine]);

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8], // rows
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8], // columns
      [0, 4, 8],
      [2, 4, 6], // diagonals
    ];

    for (const line of lines) {
      const [a, b, c] = line;
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        setWinningLine(line);
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isPlayerOne ? "X" : "O";
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (newBoard.every((square) => square !== null)) {
      setOpenDialog(true);
    } else {
      setIsPlayerOne(!isPlayerOne);
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinningLine([]);
    setIsPlayerOne(true);
    setOpenDialog(false);
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    setShowNameForm(false);
  };

  const renderSquare = (index) => {
    const isWinningSquare = winningLine.includes(index);
    return (
      <Button
        variant="contained"
        sx={{
          width: 80,
          height: 80,
          minWidth: 0,
          fontSize: "2.5rem",
          fontWeight: "bold",
          color: board[index] === "X" ? "#1976d2" : "#d32f2f",
          backgroundColor: isWinningSquare ? "#e3f2fd" : "#ffffff",
          border: "2px solid #e0e0e0",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          "&:hover": {
            backgroundColor: isWinningSquare ? "#bbdefb" : "#f5f5f5",
          },
          transition: "all 0.2s ease",
          position: "relative",
          zIndex: 2,
        }}
        onClick={() => handleClick(index)}
      >
        {board[index]}
      </Button>
    );
  };

  const isDraw = !winner && board.every((square) => square !== null);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper
        elevation={6}
        sx={{
          p: 3,
          borderRadius: "12px",
          backgroundColor: "#fafafa",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {showNameForm ? (
          <Box
            component="form"
            onSubmit={handleNameSubmit}
            sx={{
              textAlign: "center",
              width: "100%",
              maxWidth: "400px",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                mb: 3,
                color: "#333",
                fontWeight: "700",
              }}
            >
              Enter Player Names
            </Typography>
            <TextField
              label="Player 1 (X)"
              variant="outlined"
              value={playerNames.player1}
              onChange={(e) =>
                setPlayerNames({ ...playerNames, player1: e.target.value })
              }
              sx={{ mb: 2, width: "100%" }}
              inputProps={{ style: { fontSize: "1.1rem" } }}
              required
            />
            <TextField
              label="Player 2 (O)"
              variant="outlined"
              value={playerNames.player2}
              onChange={(e) =>
                setPlayerNames({ ...playerNames, player2: e.target.value })
              }
              sx={{ mb: 3, width: "100%" }}
              inputProps={{ style: { fontSize: "1.1rem" } }}
              required
            />
            <Button
              type="submit"
              variant="contained"
              sx={{
                px: 4,
                py: 1.5,
                fontSize: "1rem",
                fontWeight: "600",
                backgroundColor: "#4caf50",
                "&:hover": {
                  backgroundColor: "#388e3c",
                },
              }}
            >
              Start Game
            </Button>
          </Box>
        ) : (
          <>
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                mb: 2,
                color: "#333",
                fontWeight: "700",
              }}
            >
              Tic Tac Toe
            </Typography>

            <Typography
              variant="h6"
              sx={{
                textAlign: "center",
                mb: 3,
                color: "#555",
                fontWeight: "500",
              }}
            >
              {winner
                ? `${
                    winner === "X" ? playerNames.player1 : playerNames.player2
                  } wins!`
                : isDraw
                ? "It's a Draw!"
                : `${
                    isPlayerOne ? playerNames.player1 : playerNames.player2
                  }'s turn`}
            </Typography>

            <Box
              sx={{
                position: "relative",
                width: "fit-content",
                p: 2,
                backgroundColor: "#eeeeee",
                borderRadius: "10px",
                boxShadow: "inset 0 0 8px rgba(0,0,0,0.1)",
                margin: "0 auto",
              }}
            >
              {/* Winning line */}
              <Box sx={lineStyle} />

              {/* Centered 3x3 Grid */}
              <Grid container spacing={4} justifyContent="center">
                {[0, 1, 2].map((row) => (
                  <Grid
                    container
                    item
                    key={row}
                    spacing={4}
                    justifyContent="center"
                  >
                    {[0, 1, 2].map((col) => (
                      <Grid item key={col}>
                        {renderSquare(row * 3 + col)}
                      </Grid>
                    ))}
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Box
              sx={{
                mt: 4,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Button
                variant="contained"
                onClick={resetGame}
                sx={{
                  px: 4,
                  py: 1.5,
                  fontSize: "1rem",
                  fontWeight: "600",
                  backgroundColor: "#ff5722",
                  "&:hover": {
                    backgroundColor: "#e64a19",
                  },
                }}
              >
                Reset Game
              </Button>
            </Box>
          </>
        )}
      </Paper>

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        PaperProps={{
          sx: {
            borderRadius: "12px",
            padding: "16px",
            minWidth: "300px",
          },
        }}
      >
        <DialogTitle
          sx={{
            fontSize: "1.5rem",
            fontWeight: "600",
            color: winner ? "#4caf50" : "#2196f3",
            textAlign: "center",
          }}
        >
          {winner ? "🎉 You Won!" : "Game Over!"}
        </DialogTitle>
        <DialogContent>
          {winner ? (
            <Alert
              severity="success"
              sx={{
                fontSize: "1.1rem",
                fontWeight: "500",
                backgroundColor: "transparent",
                color: "#333",
              }}
            >
              Congratulations{" "}
              <strong>
                {winner === "X" ? playerNames.player1 : playerNames.player2}
              </strong>
              !
            </Alert>
          ) : (
            <Alert
              severity="info"
              sx={{
                fontSize: "1.1rem",
                fontWeight: "500",
                backgroundColor: "transparent",
                color: "#333",
              }}
            >
              The game ended in a draw!
            </Alert>
          )}
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center" }}>
          <Button
            onClick={resetGame}
            variant="contained"
            sx={{
              px: 4,
              py: 1,
              fontSize: "1rem",
              fontWeight: "600",
              backgroundColor: "#4caf50",
              "&:hover": {
                backgroundColor: "#388e3c",
              },
            }}
          >
            Play Again
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default TicTacToe;
