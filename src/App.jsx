import { BookList } from './componente/BookList';
import { AuthorList } from './componente/AuthorList';
import { Title } from './componente/title';
import './App.css'
// import { Condition } from './componente/condision';
import { useState } from 'react';

function App() {
  const color = '#326999ff';
  const [shows, setShow] = useState(false);
  const [inputVisible, setInputVisible] = useState(true);
  const [showAuthors, setShowAuthors] = useState(false);
  const [name, setName] = useState('');
  const [displayName, setDisplayName] = useState('');

  const showauthorsc = () => {
    setShow(!shows);
// setShowAuthors(false);

  }

  const handleInputBlur = () => {
    setInputVisible(false)
    setDisplayName(name);
    setName('');
  }
  const handleInputChange = (event) => {
    setName(event.target.value)
  }
  const handleInputKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleInputBlur();
    }
  }

  const getAuthors = () => {
    setShowAuthors(!showAuthors);
    // setShow(false);
  }

  return (
    <>
      {displayName && displayName + '  שלום'} <br /><br />
      {/* <button onClick={showA}>{showAu? 'hide' :'show'} סופרים</button> */}
      <button onClick={showauthorsc}>{shows ? ' hide ' : ' show '} books </button>
       <button onClick={getAuthors}>{showAuthors ? 'hide' : 'show'}סופרים</button>
      <div>
        {/* <button onClick={handleButtonClick}> ספרן.ית </button> */}
        { (<input type="text" name='librarian' value={name} onChange={handleInputChange} onBlur={handleInputBlur} onKeyPress={handleInputKeyPress} placeholder='librarian' />
        )}
        <br />
      </div>
      <Title color='#0a3861ff' />
     
      {/* {showAuthors&&(
        <div>
          <h2>Authors:</h2>
         <bookList showOnly={true}/>
        </div>
      )} */}
      {shows && <BookList color={color}showOnly={false} /> }
       {showAuthors && <AuthorList color={color}showOnly={false} /> }


    </>
  );
}

export default App


