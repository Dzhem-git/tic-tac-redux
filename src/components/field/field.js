import { store } from '../../store';
import { FieldLayout } from './field-layout';
import { cellClick } from '../../actions';

export const Field = () => {
	const { field, isGameEnded } = store.getState();

	return (
		<FieldLayout
			field={field}
			isGameEnded={isGameEnded}
			onCellClick={(index) => store.dispatch(cellClick(index))}
		/>
	);
};
