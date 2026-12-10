import styles from "./booklist.module.css"
import mockData from "./mockData"
import { useState, useEffect } from "react"



const BookList = () => {


    const [books, setBooks] = useState([]);
    const [value, setValue] = useState("");


    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await mockData();
                setBooks(response.books);
            }catch (error) {
                console.log("Error fetching books:", error);
            }
        }
        fetchBooks();
    }, []);


    const deleteBook = (id) => {
        const filteredBooks = books.filter((book) => ((book.id !== id)));
        setBooks(filteredBooks);
    }


    const addBook = (value) => {
        const newBook = {
            id: books.length + 1,
            title: value
        };
        setBooks([...books, newBook]);
        setValue("");
        console.log(books)
        event.preventDefault();
    }
    const handleSearch = (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredBooks = books.filter((book) =>
            book.title.toLowerCase().includes(searchTerm)
        );
        setBooks(filteredBooks);
    }
        return (
        <div className= {styles.wrapper}>
        <header>
            <div className={styles.pageBanner}>
                <h1 className={styles.title}> Book Collections</h1>
          <p>Books</p>
          <form className="searchBooks">
            <input type="text" name = "search" placeholder="Search books..." onChange={handleSearch} />
          </form>
            </div>
        </header>
        <div className={styles.bookList}>
            <h2 className={styles.title}>Books to Read</h2>
            <ul>
                {
                  books.map(({id, title}) => (
                    <li key = {id}>
                        <span className={styles.name}>{title}</span>
                        <span onClick = {()=> deleteBook(id)} className={styles.delete}>delete</span>
                    </li>
                  ))
                }
            </ul>
        </div>
        <form onSubmit={() => addBook(value)} className= {styles.addBook}>
        <input onChange = {(e) => setValue(e.target.value)} className= {styles.bookName} type = "text" placeholder = "Add a book..." />
            <button>Add</button>
        </form>


    </div>
    )
}


export default BookList;

