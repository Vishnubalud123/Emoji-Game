/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  constructor(props) {
    super(props)
    const {emojisList} = props // Destructuring props
    this.state = {
      clickedEmojisList: [],
      shuffledEmojisList: [...emojisList], // Using destructured value
      score: 0,
      topScore: 0,
      status: 'Running',
    }
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onEmojiClick = id => {
    const shuffledList = this.shuffledEmojisList()

    this.setState({shuffledEmojisList: shuffledList})

    const {clickedEmojisList, score} = this.state

    const isEmojiPresent = clickedEmojisList.includes(id)

    const clickedEmojisLength = clickedEmojisList.length
    const {emojisList} = this.props

    if (isEmojiPresent) {
      this.finishGameAndSetTopScore(clickedEmojisLength)
    } else if (clickedEmojisLength + 1 === emojisList.length) {
      this.setState(
        previousState => ({
          clickedEmojisList: [...previousState.clickedEmojisList, id],

          score: previousState.score + 1,
        }),

        () => {
          this.finishGameAndSetTopScore(score) // Finish game after the 12th click
        },
      )
    } else {
      this.setState(previousState => ({
        clickedEmojisList: [...previousState.clickedEmojisList, id],

        score: previousState.score + 1,
      }))
    }
  }

  finishGameAndSetTopScore = () => {
    this.setState(prevState => ({
      status: 'completed',
      topScore: Math.max(prevState.topScore, prevState.score),
    }))
  }

  onPlayAgain = () => {
    const {emojisList} = this.props
    this.setState({
      shuffledEmojisList: emojisList.sort(() => Math.random() - 0.5),
      score: 0,
      clickedEmojisList: [],
      status: 'Running',
    })
  }

  render() {
    const {shuffledEmojisList, score, topScore, status} = this.state
    const {emojisList} = this.props
    const gameCompletedComponent = (
      <WinOrLoseCard
        shuffledEmojisList={shuffledEmojisList}
        score={score}
        topScore={topScore}
        onPlayAgain={this.onPlayAgain}
        emojisList={emojisList}
      />
    )

    const gameRunningComponent = (
      <ul className="emojis-list-container">
        {shuffledEmojisList.map(eachEmojiDetails => (
          <EmojiCard
            eachEmojiDetails={eachEmojiDetails}
            key={eachEmojiDetails.id}
            onEmojiClick={this.onEmojiClick}
          />
        ))}
      </ul>
    )

    const isUserPlaying =
      status === 'completed' ? gameCompletedComponent : gameRunningComponent
    return (
      <div>
        <NavBar score={score} topScore={topScore} status={status} />
        <div className="bg-container">{isUserPlaying}</div>
      </div>
    )
  }
}

export default EmojiGame
