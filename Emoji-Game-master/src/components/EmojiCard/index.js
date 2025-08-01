// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {eachEmojiDetails, onEmojiClick} = props
  const {id, emojiName, emojiUrl} = eachEmojiDetails

  const onEmoji = () => {
    onEmojiClick(id)
  }
  return (
    <li className="emoji-background">
      <button type="button" className="emoji-button" onClick={onEmoji}>
        <img className="emoji-image" src={emojiUrl} alt={emojiName} />
      </button>
    </li>
  )
}

export default EmojiCard
