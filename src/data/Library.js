const books = [{
    id: 1,
    title: 'מכת מחץ',
    author:'משה כהן',
    description: 'מתח',
    status: 'adult',
    countOfQuestions: 10,
    date: '2022-8-11',
    exsist: true
}, {
   
    id: 2,
    title: 'דדי גמדי',
    author:'גורג',
    description: 'מצחיק',
    status: 'children',
    countOfQuestions: 15,
    date: '2025-8-11',
    exsist: false
}
];
export const getBooks = () => {
    return new Promise((reslove,reject)=>{
       
        reslove(books);
    })
   

}
export const addnewbook=(book)=>{


    books.push(book);
    return Promise.resolve([...books]);
}