    import { getBooks } from '../data/Library';
    // import { Book } from './Book';
    import { useState, useEffect } from 'react';
    // import { nanoid } from 'nanoid';
    import {Author} from './Author';
    export const AuthorList = ({showOnly}) => {
        console.log('in book list');
        
        
    
        const [books, setbooks] = useState([]);
    
        useEffect(() => {
            getBooks().then((data) => {
    
                setbooks(data);
            })
        }, []);

        return (<>
    
            {/* <h1>Authors:</h1> */}
        
            <ul> {books.map((b,i) => (<Author key={i} book={b.author} />))} </ul>
  
     </>
        )

    
        };
    