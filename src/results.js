import { useContext } from 'react';
import { PlayerScore } from './player';
import { DisplayScreenContext } from "./display-screen-context";

import { PLAYER_STATES, SCREENS } from './constants';

export default function Results({
	screens = 		 SCREENS,
	playerStates = PLAYER_STATES,
})
{
	const context = useContext(DisplayScreenContext)
	const displayResults = context.displayResults ? "" : "d-none";
	const thePlayerScores = displayPlayerScores(context.playersArray);

	/**
	 * When rematch button is pressed
	 */
	function rematch(context, screens, playerStates) {     
		//Hide the results
		context.setDisplayResults(false);

		//Update the players
		context.setPlayers(resetPlayerProperties(context.playersArray, playerStates));

		//Change the screen
		context.setDisplayScreen(screens.mainMenu);
	}

	/**
	 * When reset button is pressed
	 */
	function reset(context, screens){
		//Hide the results
		context.setDisplayResults(false); 
		
		//Update the players
		context.setPlayers(null);

		//Reset the game settings back to defaults
		context.setGameSettings('small');

		//Change the screen
		context.setDisplayScreen(screens.mainMenu);
	}

	/**
	 * Reset players so that a new game can start without problems
	 * @param {Array} playersArray 
	 */
	function resetPlayerProperties(playersArray,playerStates){
		let updatedPlayersArray = playersArray.slice();

		for(let player of updatedPlayersArray){
			let thePlayerState = "";
			if(player.playerId === 0){
				//Set the first player as the current so that they can go first
				thePlayerState = playerStates.current;
			}
			updatedPlayersArray[player.playerId] = Object.assign({}, updatedPlayersArray[player.playerId], {
				score: 0,
				playerState: thePlayerState,
				resultText: "",
			});
		}
		return updatedPlayersArray;
	}

	function displayPlayerScores(players){
		return players.map((player) => {
			return(
				<PlayerScore
					key = 		{player.playerId}
					playerId = 	{player.playerId}
					playerName = {player.playerName}
					score = 	{player.score}
					resultText = {player.resultText}
				/>
			)
		});
	}

	return(
		<div className={"row h-100 gx-0 justify-content-center " + displayResults}>
			<div className="col-lg-6 pt-4">
				<div className="row gx-0 justify-content-center">
					<div className="col pb-1">
						<h4 className="text-center">Game Over</h4>
					</div>
				</div>
				<div className="row gx-0 justify-content-center">
					<div className="col pb-3 text-center">
						<table className="table table-bordered">
							<thead>
								<tr className="table-dark">
									<th scope="col">Name</th>
									<th scope="col">Score</th>
									<th scope="col">Result</th>
								</tr>
							</thead>
							<tbody>
								{thePlayerScores}
							</tbody>
						</table>
					</div>
				</div>
				<div className="row gx-0 justify-content-center">
					<div className="col-md-12 btn-group btn-group-justified">
						<button type="button" className="btn btn-primary"
							value="Rematch"     
							onClick={() => rematch(context, screens, playerStates)}>Rematch
						</button> 
						<button type="button" className="btn btn-success"
							value="Reset"     
							onClick={() => reset(context, screens)}>Reset
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

///
/* export default class Results extends React.Component {

	constructor(props) {
		super(props);

		this.defaults = {
			players: [],
			screens: SCREENS,
			playerStates: PLAYER_STATES,
		}
	}

	_rematch(e) {     
		//Hide the results
		this.context.setDisplayResults(false);

		//Update the players
		this.context.setPlayers(this._resetPlayerProperties(this.context.playersArray));

		//Change the screen
		this.context.setDisplayScreen(this.defaults.screens.mainMenu);
	}

	_reset(e){
		//Hide the results
		this.context.setDisplayResults(false); 
		
		//Update the players
		this.context.setPlayers(null);

		//Reset the game settings back to defaults
		this.context.setGameSettings('small');

		//Change the screen
		this.context.setDisplayScreen(this.defaults.screens.mainMenu);
	}

	_resetPlayerProperties(playersArray){
		let updatedPlayersArray = playersArray.slice();

		for(let player of updatedPlayersArray){
			let thePlayerState = "";
			if(player.playerId === 0){
				//Set the first player as the current so that they can go first
				thePlayerState = this.defaults.playerStates.current;
			}
			updatedPlayersArray[player.playerId] = Object.assign({}, updatedPlayersArray[player.playerId], {
				score: 0,
				playerState: thePlayerState,
				resultText: "",
			});
		}
		return updatedPlayersArray;
	}


	_displayPlayerScores(players){
		return players.map((player) => {
			return(
				<PlayerScore
					key = 		{player.playerId}
					playerId = 	{player.playerId}
					playerName = {player.playerName}
					score = 	{player.score}
					resultText = {player.resultText}
				/>
			)
		});
	}
	
	

	render(){
		this.settings = Object.assign({}, this.defaults, this.props);
		let displayResults = this.context.displayResults ? "" : "d-none"; 
		return(
			<div className={"row h-100 gx-0 justify-content-center " + displayResults}>
				<div className="col-lg-6 pt-4">
					<div className="row gx-0 justify-content-center">
						<div className="col pb-1">
							<h4 className="text-center">Game Over</h4>
						</div>
					</div>
					<div className="row gx-0 justify-content-center">
						<div className="col pb-3 text-center">
							<table className="table table-bordered">
								<thead>
									<tr className="table-dark">
										<th scope="col">Name</th>
										<th scope="col">Score</th>
										<th scope="col">Result</th>
									</tr>
								</thead>
								<tbody>
									{this._displayPlayerScores(this.context.playersArray)}
								</tbody>
							</table>
						</div>
					</div>
					<div className="row gx-0 justify-content-center">
						<div className="col-md-12 btn-group btn-group-justified">
							<button type="button" className="btn btn-primary"
								value="Rematch"     
								onClick={() => this._rematch()}>Rematch
							</button> 
							<button type="button" className="btn btn-success"
								value="Reset"     
								onClick={() => this._reset()}>Reset
							</button>
						</div>
					</div>
				</div>
			</div>
		);
	}
}

Results.contextType = DisplayScreenContext; */

/* _displayPlayerScores(){
		let displayScores = [];
		let playersArray = this.context.playersArray;
		for(let player of playerArray){
			displayScores.push()
		}
	} */