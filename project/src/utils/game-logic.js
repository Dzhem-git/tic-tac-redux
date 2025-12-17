import { STATUS, PLAYER } from '../constants';
import { checkWin, checkEmptyCell, nextPlayer } from './';

export const applyPlayerMove = (state, index) => {
	if (
		state.status === STATUS.WIN ||
		state.status === STATUS.DRAW ||
		state.field[index] !== PLAYER.NOBODY
	) {
		return state;
	}

	const newField = [...state.field];
	newField[index] = state.currentPlayer;

	if (checkWin(newField, state.currentPlayer)) {
		return {
			...state,
			field: newField,
			status: STATUS.WIN,
			isGameEnded: true,
		};
	}

	if (checkEmptyCell(newField)) {
		return {
			...state,
			field: newField,
			currentPlayer: nextPlayer(state.currentPlayer),
			status: STATUS.TURN,
		};
	}

	return {
		...state,
		field: newField,
		status: STATUS.DRAW,
		isGameEnded: true,
	};
};

export const restartGame = () => ({
	status: STATUS.TURN,
	currentPlayer: PLAYER.CROSS,
	field: new Array(9).fill(PLAYER.NOBODY),
	isGameEnded: false,
});
