// Write your code here.
import './index.css'

const NavBar = ({score, topScore, status}) => {
  let displayScore
  if (status === 'completed') {
    displayScore = true
  } else {
    displayScore = false
  }
  return (
    <nav className="nav-bar">
      <div className="game-title-container">
        <img
          className="emoji-logo"
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
        />
        <h1 className="emoji-game"> Emoji Game </h1>
      </div>
      <div className={`score-container ${displayScore}`}>
        {displayScore ? '' : <p className="score"> Score: {score}</p>}
        {displayScore ? '' : <p className="score"> Top Score: {topScore} </p>}
      </div>
    </nav>
  )
}

export default NavBar
