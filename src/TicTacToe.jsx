import {useEffect, useState} from "react";

export const TicTacToe = () => {

	const [cells, setCells] = useState(
		['', '', '',
			'', '', '',
			'', '', '']);
	const [isCross, setIsCross] = useState(true);
	const [isFinish, setIsFinish] = useState(false);
	const [gameState, setGameState] = useState('In progress');

	const handleClick = (id) => {
		if(isFinish) return;
		if(cells[id] === ''){
			const newCells = cells.slice()
			newCells[id] = isCross? 'X' : 'O';
			setCells(newCells);
			setIsCross(!isCross);
		}
	}

	useEffect(() => {
		const lines = [
			[0, 1, 2],
			[3, 4, 5],
			[6, 7, 8],
			[0, 3, 6],
			[1, 4, 7],
			[2, 5, 8],
			[0, 4, 8],
			[2, 4, 6]
		];
		for(let i = 0; i < 8; i++){
			const [a, b, c] = lines[i];
			if(cells[a] && cells[a] === cells[b] && cells[b] === cells[c]){
				setGameState('Winner: ' + cells[a]);
				setIsFinish(true);
				return;
			}
		}
		if(cells.filter(c => c === '').length === 0){
			setIsFinish(true);
			setGameState('Tie');
		}
	}, [cells]);

	return (
		<div className={'card mx-auto'} style={{'max-width': '500px'}}>
			<h2 className={'card-title text-center'}>Tic-tac-toe</h2>
			<p className={'text-center'}>{gameState}</p>
			<button className={'btn btn-primary mx-3'} onClick={() => {setGameState('In progress'); setIsFinish(false); setIsCross(true); setCells(['', '', '', '', '', '', '', '', ''])}}>Restart</button>
			<div className={'card-body'}>
				<div style={{'grid-template-columns': '1fr 1fr 1fr'}} className={'d-grid gap-2 bg-secondary'}>
					<Cell value={cells[0]} handleClick={() => handleClick(0)}/>
					<Cell value={cells[1]} handleClick={() => handleClick(1)}/>
					<Cell value={cells[2]} handleClick={() => handleClick(2)}/>
					<Cell value={cells[3]} handleClick={() => handleClick(3)}/>
					<Cell value={cells[4]} handleClick={() => handleClick(4)}/>
					<Cell value={cells[5]} handleClick={() => handleClick(5)}/>
					<Cell value={cells[6]} handleClick={() => handleClick(6)}/>
					<Cell value={cells[7]} handleClick={() => handleClick(7)}/>
					<Cell value={cells[8]} handleClick={() => handleClick(8)}/>
				</div>
			</div>
		</div>
	)
}

const Cell = ({value, handleClick}) => {
	return (
		<button onClick={handleClick} className={'btn btn-light'} style={{'aspectRatio': '1 / 1', 'border-radius': '0px', 'font-size': '70px'}}>{value}</button>
	)
}