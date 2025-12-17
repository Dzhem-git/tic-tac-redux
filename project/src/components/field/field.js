import { PLAYER } from '../../constants';
import { FieldLayout } from './field-layout';
import PropTypes from 'prop-types';

export const Field = ({ field, isGameEnded, onCellClick }) => {
	return (
		<FieldLayout field={field} onCellClick={onCellClick} isGameEnded={isGameEnded} />
	);
};

Field.propTypes = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOBODY, PLAYER.NOBODY]),
	),
	onCellClick: PropTypes.func,
	isGameEnded: PropTypes.bool,
};
