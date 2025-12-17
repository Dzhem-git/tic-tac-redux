import { STATUS, PLAYER } from './constants';
import { applyPlayerMove, restartGame } from './utils/game-logic';

const initialState = {
	status: STATUS.TURN,
	currentPlayer: PLAYER.CROSS,
	field: new Array(9).fill(PLAYER.NOBODY),
	isGameEnded: false,
};

export const reducer = (state = initialState, action) => {
	switch (action.type) {
		case 'CELL_CLICK':
			return applyPlayerMove(state, action.payload.index);

		case 'RESTART':
			return restartGame();

		default:
			return state;
	}
};
