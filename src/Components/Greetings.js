import {useState} from 'react'
import './index.css'

const Greetings = ({greetingsList}) => {
  // English (first item) is the default tab
  const [activeId, setActiveId] = useState(greetingsList[0].id)

  const onChangeLanguage = id => setActiveId(id)

  const {imageUrl, imageAltText} = greetingsList.find(
    each => each.id === activeId,
  )

  return (
    <div className="multilingual-greetings">
      <h1 className="heading">Multilingual Greetings</h1>

      <ul className="tab-list">
        {greetingsList.map(({id, buttonText}) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onChangeLanguage(id)}
              className={id === activeId ? 'tab-btn active-tab-btn' : 'tab-btn'}
            >
              {buttonText}
            </button>
          </li>
        ))}
      </ul>

      <img src={imageUrl} alt={imageAltText} className="greeting-img" />
    </div>
  )
}

export default Greetings
