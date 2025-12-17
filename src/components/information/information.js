import { store } from '../../store';
import { PLAYER_ACTION, PLAYER_NAME, STATUS } from '../../constants';
import { InformationLayout } from './information-layout';

export const Information = () => {
	const { status, currentPlayer } = store.getState();

	const playerAction = PLAYER_ACTION[status];
	const playerName = PLAYER_NAME[currentPlayer];

	let information;
	if (status === STATUS.DRAW) {
		information = 'Ничья';
	} else if (playerAction && playerName) {
		information = `${playerAction}: ${playerName}`;
	} else {
		information = 'Игра';
	}

	return <InformationLayout information={information} />;
};
