import { GameLayout } from './game-layout';
import { useEffect, useState } from 'react';
import { store } from './store';
import { cellClick, restart } from './actions';

export const Game = () => {
	const [, setSubscribe] = useState(0);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => setSubscribe((p) => p + 1));
		return () => unsubscribe();
	}, []);

	const { status, currentPlayer, field, isGameEnded } = store.getState();

	return (
		<GameLayout
			status={status}
			currentPlayer={currentPlayer}
			field={field}
			isGameEnded={isGameEnded}
			onCellClick={(index) => store.dispatch(cellClick(index))}
			onRestart={() => store.dispatch(restart())}
		/>
	);
};
