// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {score, onPlayAgain, emojisList} = props

  const onPlayAgainButton = () => {
    onPlayAgain()
  }

  let isPlayerWin = false
  const totalScore = emojisList.length

  if (score === totalScore) {
    isPlayerWin = true
  } else {
    isPlayerWin = false
  }

  return (
    <div className="results-bg-container">
      <img
        className="result-image"
        src={
          isPlayerWin
            ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
            : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
        }
        alt="win or lose"
      />
      <div className="result-container">
        <h1 className="player-result-status">
          {isPlayerWin ? 'You Won' : 'You Lose'}
        </h1>
        <p className="best-score">{isPlayerWin ? 'Best Score' : 'Score'}</p>
        <p className="player-score">{score}/12</p>
        <div>
          <button
            onClick={onPlayAgainButton}
            type="button"
            className="play-again-button"
          >
            Play Again
          </button>{' '}
        </div>
      </div>
    </div>
  )
}

export default WinOrLoseCard
