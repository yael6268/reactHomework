import { getBooks, addnewbook } from '../data/Library';
import { Book } from './Book';
import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';

export const BookList = ({ showOnly }) => {
    console.log('in book list');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [books, setbooks] = useState([]);

    const loadbook = async () => {
        setLoading(true);
        try {
            const books = await getBooks();
            setbooks(books);

        } catch (error) {
            console.log('error in loading', error);
            setError(true);


        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        getBooks().then((data) => {

            loadbook();
        })
    }, []);

    const addbook = (event) => {
        event.preventDefault();

        const newbook = {
            id: nanoid(),
            title: event.target.title.value,
            author: event.target.author.value,
            description: event.target.description.value,
            status: event.target.status.value,
            countOfQuestions: event.target.countOfQuestions.value,
            date: event.target.date.value,
            exsist: event.target.exsist.value,
        }
        console.log("book");





        addnewbook(newbook).then(data => {
            setbooks(data);


        })
        event.target.reset();


    };
    return (<>

        <h1>welcome to the library😊</h1>
   
        <ul>      {books.map(b => <Book key={b.id} book={b} showOnly={showOnly} />)} </ul>

        <form onSubmit={addbook}>
            <input type="text" name="title" placeholder='title' /> <br />
            <input type="text" name='author' placeholder='author'  /> <br />
            <input type="text" name='description' placeholder='description'  /> <br />
            <select name='status' >
                <option value='adult'>adult</option>
                <option value='children'>children</option>
            </select><br />

            <input type="number" name='countOfQuestions' placeholder='countOfQuestions'  /> <br />

            <input type="date" name='date' placeholder='date'  /> <br />
            <select name='exsist' >
                <option value='true'>true</option>
                <option value='false'>false</option>
            </select>
            <br />
            <button type='onSubmit'> add new book </button>
        </form>
    </>);

}


