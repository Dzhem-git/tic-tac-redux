import { PLAYER } from '../constants';

export const nextPlayer = (p) => (p === PLAYER.CROSS ? PLAYER.NOUGHT : PLAYER.CROSS);
