import { useRef, useState } from 'react';

import "../styles/LeafUpgrades.css"

const pages: string[] = [
    "/book/leaf-book-page-1.png",
    "/book/leaf-book-page-2.png",
    "/book/leaf-book-page-3.png",
    "/book/leaf-book-page-4.png",
    "/book/leaf-book-page-5.png",
    "/book/leaf-book-page-6.png",
    "/book/leaf-book-page-7.png",
    "/book/leaf-book-page-8.png",
    "/book/leaf-book-page-9.png",
    "/book/leaf-book-page-10.png",
];

export function LeafUpgrades({ enable }: { enable: boolean })
{
    const pageImages = useRef(pages);
    const bookIndex = useRef(0);
    const [closedBook, setClosedBook] = useState(true);

    function updatePage(index: number)
    {
        document.documentElement.style.setProperty('--left-page-image', `url(${pageImages.current[index - 1]})`);
        document.documentElement.style.setProperty('--right-page-image', `url(${pageImages.current[index]})`);
    }

    function openBook()
    {
        if(closedBook)
        {
            document.documentElement.style.setProperty('--leaf-book-image', `none`);
            setClosedBook(false);
            bookIndex.current += 1;
            updatePage(bookIndex.current);
        }
    }

    function closeBook()
    {
        document.documentElement.style.setProperty('--leaf-book-image', `url('/book/leaf-book.png')`);
        setClosedBook(true);
        bookIndex.current = 0;
    }

    function lastPage()
    {
        if(bookIndex.current >= 2)
        {   if(!closedBook)
            {
                bookIndex.current -= 2;
                updatePage(bookIndex.current);
            }
        }
        else
        {
            closeBook();
        }
    }

    function nextPage()
    {
        if(bookIndex.current <= 8)
        {
            if(!closedBook)
            {
                bookIndex.current += 2;
                updatePage(bookIndex.current);
            }
        }
    }

    return (
    <>
        <div style={{"display": enable  ? "block" : "none"} as React.CSSProperties}>
            <div className="leaf-book" onClick={openBook}>
                <div className="left-page" onClick={lastPage} style={{"display": closedBook  ? "none" : "block"} as React.CSSProperties}/>
                <div className="right-page" onClick={nextPage} style={{"display": closedBook  ? "none" : "block"} as React.CSSProperties} />
            </div>
        </div>
    </>
  )
}

export default LeafUpgrades