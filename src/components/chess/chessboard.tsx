'use client';

import React, { useMemo } from 'react';
import {
  WhiteKing, WhiteQueen, WhiteRook, WhiteBishop, WhiteKnight, WhitePawn,
  BlackKing, BlackQueen, BlackRook, BlackBishop, BlackKnight, BlackPawn,
} from '@/components/chess-pieces';
import { cn } from '@/lib/utils';

type PieceComponent = React.FC<React.SVGProps<SVGSVGElement>>;

const pieceMap: { [key: string]: PieceComponent } = {
  K: WhiteKing, Q: WhiteQueen, R: WhiteRook, B: WhiteBishop, N: WhiteKnight, P: WhitePawn,
  k: BlackKing, q: BlackQueen, r: BlackRook, b: BlackBishop, n: BlackKnight, p: BlackPawn,
};

type Board = (string | null)[][];

function fenToBoard(fen: string): Board {
  const board: Board = Array(8).fill(null).map(() => Array(8).fill(null));
  const fenBoard = fen.split(' ')[0];
  const rows = fenBoard.split('/');

  rows.forEach((row, rowIndex) => {
    let colIndex = 0;
    for (const char of row) {
      if (isNaN(parseInt(char))) {
        board[rowIndex][colIndex] = char;
        colIndex++;
      } else {
        colIndex += parseInt(char);
      }
    }
  });

  return board;
}

interface ChessboardProps {
  fen: string;
}

const Chessboard: React.FC<ChessboardProps> = ({ fen }) => {
  const board = useMemo(() => fenToBoard(fen), [fen]);

  const renderSquare = (piece: string | null, rowIndex: number, colIndex: number) => {
    const isLight = (rowIndex + colIndex) % 2 === 0;
    const PieceComponent = piece ? pieceMap[piece] : null;

    return (
      <div
        key={`${rowIndex}-${colIndex}`}
        className={cn(
          'w-full h-full flex items-center justify-center',
          isLight ? 'bg-stone-200' : 'bg-stone-500'
        )}
      >
        {PieceComponent && <PieceComponent className="w-4/5 h-4/5 max-w-full max-h-full" />}
      </div>
    );
  };

  return (
    <div className="w-full aspect-square grid grid-cols-8 grid-rows-8 border-4 border-stone-700 rounded-md overflow-hidden shadow-2xl">
      {board.map((row, rowIndex) =>
        row.map((piece, colIndex) => renderSquare(piece, rowIndex, colIndex))
      )}
    </div>
  );
};

export default Chessboard;
