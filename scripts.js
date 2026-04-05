table = document.querySelector(".table")
addBookButton = document.querySelector(".addBookButton")
addBookPopup = document.querySelector(".addBookPopup")
submitBook = document.querySelector(".submitBook")
titleInput = document.querySelector("#title")
authorInput= document.querySelector("#author")
numberOfPagesReadInput = document.querySelector("#numberOfPagesRead")
reviewInput =document.querySelector("#review")
let books = []
class BookObjectConstructor{
    BookObjectConstructor = function(title,author,numberOfPagesRead,review){
        this.title = title;
        this.author = author;
        this.numberOfPagesRead = numberOfPagesRead;
        this.review = review;
        this.reading = false
        books.push(this)
    }
    
}
addBookButton.addEventListener("click", e=>{
    addBookPopup.showModal()
})

submitBook.addEventListener("click" ,e=>{
    book = new BookObjectConstructor(titleInput.value,authorInput.value,numberOfPagesReadInput.value,reviewInput.value);
    bookArray = [titleInput.value,authorInput.value,numberOfPagesReadInput.value,reviewInput.value]
    //temporary book array to add user input values into table
    tr = document.createElement("tr")
    bookArray.forEach(element => {
        td=document.createElement("td");
        td.innerText = element;
        tr.append(td);
    });
    //adding all the sections of the table to the row

    cross = document.createElement("img")
    cross.setAttribute("src","./cross.svg")
    cross.setAttribute("class","cross")
    cross.addEventListener("click", e=>{
        arrayOfCrosses = document.querySelectorAll(".cross")
        arrayOfTr = document.querySelectorAll("tr")
        arrayOfCrosses.forEach((element,index,array)=>{
            if(element==e.target){
                arrayOfTr[index+1].remove()
                books.splice(index,1)
                console.log(books)
            }
        })
    })
    tr.append(cross)
    
    //adding a cross image to delete a row if the user wants to
    readingOrNot = document.createElement("img")
    readingOrNot.setAttribute("src","./bookClosed.svg")
    readingOrNot.setAttribute("class","bookClosedImage")
    readingOrNot.addEventListener("click",e=>{
        if(readingOrNot.getAttribute("src")=="./bookClosed.svg"){
            readingOrNot.setAttribute("src","./bookOpen.svg")
            book.reading = true
        }
        else{
            readingOrNot.setAttribute("src","./bookClosed.svg")
            book.reading = false
        }
    })
    tr.append(readingOrNot)
    //adding a toggleable image to show if the user is reading it or not

    book
    table.append(tr)


    addBookPopup.close()
})

