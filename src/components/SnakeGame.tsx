import { useEffect, useRef, useState, useCallback } from 'react';
import { Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Point>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some((s) => s.x === newFood!.x && s.y === newFood!.y)) break;
    }
    setFood(newFood);
  }, []);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
      };

      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      setDirection(nextDirection);
      return newSnake;
    });
  }, [gameOver, isPaused, nextDirection, food, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setNextDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setNextDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setNextDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setNextDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused((p) => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 100);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize); ctx.stroke();
    }

    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(food.x * cellSize + 1, food.y * cellSize + 1, cellSize - 2, cellSize - 2);

    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ffff' : '#00aaaa';
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
    });
  }, [snake, food]);

  const resetGame = () => {
    if (score > highScore) setHighScore(score);
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood(INITIAL_SNAKE);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-2 bg-black border-4 border-cyan-500 relative tearing">
      <div className="flex justify-between w-full px-2 py-1 bg-cyan-900/30 border-b-2 border-cyan-500">
        <div className="flex flex-col">
          <span className="text-[12px] font-bold text-cyan-400">DATA_VALUE</span>
          <span className="text-2xl font-black text-cyan-400 font-mono tracking-tighter">
            {score.toString().padStart(6, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[12px] font-bold text-magenta-500">RECORD_MAX</span>
          <span className="text-2xl font-black text-magenta-500 font-mono tracking-tighter">
            {highScore.toString().padStart(6, '0')}
          </span>
        </div>
      </div>

      <div className="relative border-4 border-magenta-500">
        <canvas ref={canvasRef} width={400} height={400} className="bg-black max-w-full aspect-square block" />
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-20">
            {gameOver ? (
              <div className="text-center">
                <h2 className="text-5xl font-black text-magenta-500 mb-8 glitch-active" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <button onClick={resetGame} className="px-6 py-4 bg-magenta-500 text-black font-black uppercase text-xl hover:bg-white transition-colors">
                  &gt; REBOOT_PROCESS
                </button>
              </div>
            ) : (
              <button onClick={() => setIsPaused(false)} className="group flex flex-col items-center gap-4">
                <div className="w-24 h-24 bg-cyan-500 flex items-center justify-center animate-pulse">
                  <Play size={64} fill="black" />
                </div>
                <span className="text-cyan-400 font-bold tracking-[0.5em]">&gt; RESUME_STREAM</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="w-full flex justify-between items-center px-2 py-1 bg-cyan-900/10">
        <div className="text-[10px] text-cyan-500/60 uppercase">CMD: ARROWS_DIR // SPACE_BREAK</div>
        <button onClick={() => setIsPaused(!isPaused)} className="text-magenta-500 hover:text-white font-bold">
          {isPaused ? '[INIT]' : '[STOP]'}
        </button>
      </div>
    </div>
  );
}
