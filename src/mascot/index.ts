/**
 * マスコット「つきのこ」の動き。ホームのトップカードの中身。
 *
 * 画面が使うのは `MascotCard` と、時刻から動きを選ぶ `motionIdAt`。
 */
export { MascotCard, type MascotCardProps } from './MascotCard';
export { MOTION_IDS, motions, type MotionId } from './motions';
export { motionIdAt, MOTION_BY_HOUR } from './schedule';
