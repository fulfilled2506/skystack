import { SLAB_HEIGHT } from '../game/constants';
import { faceColors } from '../game/colors';
import { project, slabFaces } from '../game/iso';
import type { Slab } from '../game/types';
import { Circle, G, Polygon } from 'react-native-svg';

interface IsoSlabProps {
  slab: Slab;
  y: number;
  opacity?: number;
}

export function IsoSlab({ slab, y, opacity = 1 }: IsoSlabProps) {
  const faces = slabFaces(slab.x, y, slab.z, slab.width, slab.depth, SLAB_HEIGHT);
  const colors = faceColors(slab.hue);
  return (
    <G opacity={opacity}>
      <Polygon points={faces.left} fill={colors.left} />
      <Polygon points={faces.right} fill={colors.right} />
      <Polygon points={faces.top} fill={colors.top} />
    </G>
  );
}

interface SparkProps {
  x: number;
  y: number;
  z: number;
  hue: number;
  life: number;
  maxLife: number;
}

export function Spark({ x, y, z, hue, life, maxLife }: SparkProps) {
  const p = project(x, y, z);
  const t = Math.max(0, life / maxLife);
  return (
    <Circle
      cx={p.x}
      cy={p.y}
      r={3.2 + (1 - t) * 2}
      fill={`hsla(${hue}, 90%, 70%, ${t})`}
    />
  );
}
