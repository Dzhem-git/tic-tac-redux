import { Field } from './components/field/field';
import { Information } from './components/information/information';
import styles from './game.module.css';
import PropTypes from 'prop-types';
import { PLAYER, STATUS } from './constants';
import { store } from './store';
import { restart } from './actions';

export const GameLayout = ({
	status,
	currentPlayer,
	field,
	isGameEnded,
	onCellClick,
}) => {
	return (
		<div className={styles.game}>
			<Information
				status={status}
				currentPlayer={currentPlayer}
				isGameEnded={isGameEnded}
			/>

			<Field field={field} isGameEnded={isGameEnded} onCellClick={onCellClick} />

			<button
				className={styles.restartButton}
				onClick={() => store.dispatch(restart())}
				disabled={!isGameEnded}
			>
				Начать заново
			</button>
		</div>
	);
};

GameLayout.propTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	),
	isGameEnded: PropTypes.bool,
	onCellClick: PropTypes.func,
};
