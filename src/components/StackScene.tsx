import { ISO_TILE, MAX_VISIBLE_SLABS, SLAB_HEIGHT } from '../game/constants';
import { makePedestal, type StackGame } from '../game/engine';
import { project } from '../game/iso';
import { IsoSlab, Spark } from './IsoSlab';
import { G, Svg } from 'react-native-svg';

interface StackSceneProps {
  game: StackGame;
  width: number;
  height: number;
}

export function StackScene({ game, width, height }: StackSceneProps) {
  const pedestal = makePedestal();
  const start = Math.max(0, game.slabs.length - MAX_VISIBLE_SLABS);
  const cam = project(0, game.cameraY, 0);
  const shakeX = (Math.random() - 0.5) * game.shake;
  const shakeY = (Math.random() - 0.5) * game.shake * 0.4;
  const originX = width / 2 + shakeX;
  const originY = height * 0.62 - cam.y + shakeY;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <G transform={`translate(${originX}, ${originY})`}>
        <IsoSlab slab={pedestal} y={-SLAB_HEIGHT * 1.35} opacity={0.85} />
        {game.slabs.slice(start).map((slab, i) => (
          <IsoSlab key={`s-${start + i}`} slab={slab} y={(start + i) * SLAB_HEIGHT} />
        ))}
        {game.leftovers.map((item, i) => (
          <IsoSlab
            key={`l-${i}`}
            slab={item.slab}
            y={item.y}
            opacity={Math.max(0, item.life)}
          />
        ))}
        {game.status === 'playing' ? (
          <IsoSlab slab={game.moving} y={game.slabs.length * SLAB_HEIGHT} />
        ) : null}
        {game.particles.map((p, i) => (
          <Spark
            key={`p-${i}`}
            x={p.x}
            y={p.y}
            z={p.z}
            hue={p.hue}
            life={p.life}
            maxLife={p.maxLife}
          />
        ))}
      </G>
    </Svg>
  );
}

export const TILE = ISO_TILE;
