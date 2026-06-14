export const Book = (props) => {
    const { book ,showOnly} = props;

    const currentDate = new Date();
    console.log(currentDate);
    
    const bookDate = new Date(book.date);
    console.log(bookDate);
      
 
    
    const isNewBook = (currentDate - bookDate) <= 365 * 24 * 60 * 60 * 1000;
    const backgroundColor = book.countOfQuestions > 10 ? 'lightcoral' : 'white';
    
    const  showDetails=()=>{
    alert("פרטי הספר:"+book.title +" ,"+book.description+" ,"+book.status+" ,"+book.countOfQuestions+" ,"+book.Date+" ,"+book.exsist)
    }
    return (
       
    <li style={{backgroundColor}}> 
   {/* {showOnly ?(
      <p>{book.author}</p> */}
   {/* ) */}
   
      <div>
        <h3> {book.title} </h3>
        <p> {book.description}</p>
        <p>{book.author}</p>
        <p>{book.status}</p>
        <p>{book.countOfQuestions}</p>
        <p>{book.date}</p>
        <p>{book.exsist ? 'yes' : 'no'}</p>
        {isNewBook&&<p>ספר חדש</p> }
         <button onClick={showDetails} style={{backgroundColor:' #c8dadcff'}}>השאל</button><br /> 
         <p> </p>
  </div>
   
  {/* } */}
  </li >
   ); 

};