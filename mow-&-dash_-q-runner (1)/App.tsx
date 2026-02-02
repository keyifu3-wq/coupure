
import React, { useState, useEffect, useRef } from 'react';
import Game from './components/Game';
import { GameStatus, ActivePowerUps } from './types';
import { POWERUP_DURATION, INTERNAL_WIDTH, INTERNAL_HEIGHT, PLAYER_WIDTH, PLAYER_HEIGHT } from './constants';
import { drawCoverBackground, drawPlayer } from './components/AssetSprites';

const App: React.FC = () => {
  const [status, setStatus] = useState<GameStatus>(GameStatus.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [frame, setFrame] = useState(0);
  const coverCanvasRef = useRef<HTMLCanvasElement>(null);
  const lastTimeRef = useRef<number>(0);

  const [activePowerUps, setActivePowerUps] = useState<ActivePowerUps>({
    speed: 0,
    double: 0,
    hasShield: false
  });

  // 封面动画循环 (支持 Delta Time)
  useEffect(() => {
    let animId: number;
    const loop = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      const dt = elapsed / (1000 / 60);
      const constrainedDt = Math.min(dt, 3);

      setFrame(f => f + constrainedDt);

      const canvas = coverCanvasRef.current;
      if (canvas && status === GameStatus.START) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // 我们这里向下取整 frame 用于绘制，保证像素感
          const drawFrame = Math.floor(frame);
          drawCoverBackground(ctx, INTERNAL_WIDTH, INTERNAL_HEIGHT, drawFrame);
          drawPlayer(
            ctx, 
            INTERNAL_WIDTH / 2 - PLAYER_WIDTH / 2, 
            INTERNAL_HEIGHT * 0.53, 
            PLAYER_WIDTH, 
            PLAYER_HEIGHT, 
            drawFrame, 
            undefined, 
            true
          );
        }
      }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [status, frame]);

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    setStatus(GameStatus.GAMEOVER);
    if (finalScore > highScore) setHighScore(finalScore);
  };

  const startGame = () => {
    setScore(0);
    setStatus(GameStatus.PLAYING);
    lastTimeRef.current = performance.now();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#080808] p-4 font-['Press_Start_2P'] select-none">
      <div className="relative overflow-hidden rounded-[3rem] border-[14px] border-[#1a1a1a] shadow-[0_40px_80px_-20px_rgba(0,0,0,1)] bg-[#90b040]" style={{ width: 400, height: 700 }}>
        
        {/* CRT 纹理 */}
        <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.04]" style={{ 
          background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.5) 50%)',
          backgroundSize: '100% 3px'
        }} />

        <Game 
          status={status} 
          onGameOver={handleGameOver} 
          onScoreUpdate={setScore} 
          onPowerUpUpdate={setActivePowerUps}
        />

        {/* 封面 */}
        {status === GameStatus.START && (
          <div className="absolute inset-0 z-10 flex flex-col items-center">
            <canvas 
              ref={coverCanvasRef}
              width={INTERNAL_WIDTH}
              height={INTERNAL_HEIGHT}
              className="w-full h-full"
            />
            
            <div className="absolute bottom-14 w-full flex justify-center px-12">
                <button 
                  onClick={startGame}
                  className="w-full bg-white text-[#2e4c94] py-7 px-4 font-bold border-[6px] border-[#3b5ba5] rounded-[2.5rem] shadow-[0_10px_0_#2e4c94] active:shadow-none active:translate-y-[10px] transition-all text-sm tracking-[0.25em] uppercase flex items-center justify-center hover:bg-neutral-50"
                >
                  START GAME
                </button>
            </div>
          </div>
        )}

        {/* HUD */}
        {status === GameStatus.PLAYING && (
          <div className="absolute top-10 left-10 right-10 flex flex-col gap-4 pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-white/95 p-5 rounded-2xl border-[4px] border-[#2e4c94] shadow-[8px_8px_0_#2e4c94] text-[#2e4c94]">
                <p className="text-[8px] font-black mb-2 tracking-widest opacity-60">SCORE</p>
                <p className="text-3xl leading-none font-black">{score}</p>
              </div>
            </div>
          </div>
        )}

        {/* GameOver */}
        {status === GameStatus.GAMEOVER && (
          <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center text-white p-12 text-center animate-in zoom-in duration-300">
            <h2 className="text-3xl mb-12 text-red-500 italic font-black tracking-tighter drop-shadow-[0_5px_0_#000]">MISSION FAILED</h2>
            <div className="w-full border-[8px] border-white/5 rounded-[2.5rem] p-12 mb-12 bg-white/5 shadow-inner">
              <p className="text-[10px] mb-6 opacity-40 uppercase tracking-[0.4em]">Grass Mown</p>
              <p className="text-8xl mb-8 text-yellow-400 font-bold drop-shadow-[0_6px_0_#854d0e]">{score}</p>
              <p className="text-[9px] opacity-30 uppercase tracking-widest">Personal Best: {highScore}</p>
            </div>
            <button 
              onClick={startGame}
              className="bg-white text-black px-12 py-7 w-full rounded-3xl border-b-[12px] border-neutral-400 active:border-b-0 active:translate-y-[12px] font-black text-sm tracking-[0.2em] transition-all"
            >
              RETRY MISSION
            </button>
          </div>
        )}
      </div>
      
      <div className="mt-14 text-white/20 text-[10px] tracking-[0.6em] font-black uppercase">
        DRAG TO MOVE • TAP TO START
      </div>
    </div>
  );
};

export default App;
