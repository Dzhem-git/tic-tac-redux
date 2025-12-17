import { reducer } from './reducer';

const createStore = (reducer) => {
	let state = reducer(undefined, { type: '@@INIT' });
	let listeners = [];

	const getState = () => state;

	const subscribe = (listener) => {
		listeners.push(listener);

		return () => {
			listeners = listeners.filter((l) => l !== listener);
		};
	};

	const dispatch = (action) => {
		state = reducer(state, action);
		listeners.forEach((listener) => listener());
	};

	return { getState, dispatch, subscribe };
};

export const store = createStore(reducer);
