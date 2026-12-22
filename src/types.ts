interface chunkProps {
  id: number;
  click: Function;
  board: cell[];
}

export type { chunkProps };

type player = 1 | 2;

export type { player };

type cell = null | player;

export type { cell };
