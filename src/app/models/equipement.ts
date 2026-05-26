export interface Equipment {
  id: string;

  type: string;

  x: number;
  y: number;

  width: number;
  height: number;

  scaleX?: number;
  scaleY?: number;

  rotation: number;
  image: string;
}
