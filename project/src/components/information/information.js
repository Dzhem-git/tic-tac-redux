import { PLAYER_NAME, PLAYER_ACTION, STATUS, PLAYER } from '../../constants';
import { InformationLayout } from './information-layout';
import PropTypes from 'prop-types';

export const Information = ({ status, currentPlayer }) => {
	const playerAction = PLAYER_ACTION[status];
	const playerName = PLAYER_NAME[currentPlayer];

	let information;
	if (status === 'DRAW') {
		information = 'Ничья';
	} else if (playerAction && playerName) {
		information = `${playerAction}: ${playerName}`;
	} else {
		information = 'Игра';
	}

	return <InformationLayout information={information} />;
};

Information.propTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOBODY, PLAYER.NOBODY]),
};
