export const cellClick = (index) => ({
	type: 'CELL_CLICK',
	payload: { index },
});

export const restart = () => ({
	type: 'RESTART',
});
