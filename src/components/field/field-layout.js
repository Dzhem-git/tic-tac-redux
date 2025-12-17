import { PLAYER, PLAYER_SIGN } from '../../constants';
import styles from './field.module.css';
import PropTypes from 'prop-types';

export const FieldLayout = ({ field, isGameEnded, onCellClick }) => (
	<div className={styles.field}>
		{field.map((cellPlayer, index) => (
			<button
				key={index}
				className={styles.cell}
				onClick={() => onCellClick(index)}
				disabled={isGameEnded || cellPlayer !== PLAYER.NOBODY}
			>
				{PLAYER_SIGN[cellPlayer]}
			</button>
		))}
	</div>
);

FieldLayout.propTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGHT, PLAYER.NOBODY]),
	),
	isGameEnded: PropTypes.bool,
	onCellClick: PropTypes.func,
};
