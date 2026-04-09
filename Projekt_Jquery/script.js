var arrBookDetails = [];
var booKId = 0;
var bookDetailslocalStorage = [];
var dataBookDetails;
var updateBookDetails;

$(document).ready(function () {
    $("#shimmerLoader").fadeOut(300);
    $("#tblBooksData").fadeIn(300);
    bookDetailslocalStorage = JSON.parse(localStorage.getItem("BookDetails"));

    if(bookDetailslocalStorage !== null && bookDetailslocalStorage.length > 0){
        appendArrayDataToTable(bookDetailslocalStorage);
        arrBookDetails = bookDetailslocalStorage;
        booKId = bookDetailslocalStorage[bookDetailslocalStorage.length -1].id;
        $("#tblBodyBookData tr").hide().slideDown(400);
    } else {
        arrBookDetails = [];
    }

    $("#bookForm").validate({
        rules: {
            BookName: {
                required: true
            },
            BookAuthor: {
                required: true
            },
            BookPrice: {
                required: true,
                number: true,
                min: 1
            },
            BookQuantity: {
                required: true,
                number: true,
                min: 0
            },
            BookIsbnNumber: {
                required: true,
                digits: true
            },
            BookPublisher: {
                required: true
            },
            BookDescription: {
                required: true
            }
        },
        messages: {
            BookName: "Podaj tytuł książki",
            BookAuthor: "Podaj autora",
            BookPrice: {
                required: "Podaj cenę",
                number: "Cena musi być liczbą",
                min: "Cena musi być > 0"
            },
            BookQuantity: {
                required: "Podaj ilość",
                number: "Musi być liczba",
                min: "Nie może być ujemna"
            },
            BookIsbnNumber: {
                required: "Podaj ISBN",
                digits: "Tylko cyfry"
            },
            BookPublisher: "Podaj wydawnictwo",
            BookDescription: "Podaj opis"
        },
        errorElement: "div",
        errorClass: "text-danger",
        
        submitHandler: function(form) {
            insertBook();
        }
    });

    $("#btnRest").click(function () {
    restPageInput();
});

});

function insertBook() {

    $("#shimmerLoader").show();
    $("#tblBooksData").hide();

    booKId += 1;

    var authorName = $("#BookAuthor").val();
    var bookName = $("#BookName").val();
    var priceName = $("#BookPrice").val();
    var quantityName = $("#BookQuantity").val();
    var isbnNumberName = $("#BookIsbnNumber").val();
    var publisherName = $("#BookPublisher").val();
    var descriptionName = $("#BookDescription").val();

    arrBookDetails.push({
        id: booKId,
        BookName: bookName,
        BookAuthor: authorName,
        BookPrice: priceName,
        BookQuantity: quantityName,
        BookIsbnNumber: isbnNumberName,
        BookPublisher: publisherName,
        BookDescription: descriptionName
    });

    localStorage.setItem("BookDetails", JSON.stringify(arrBookDetails));

    appendArrayDataToTable(arrBookDetails);

    $("form").animate({
        opacity: 0.5
    }, 200).animate({
        opacity: 1
    }, 200);
}

function appendArrayDataToTable(arrBooks) {

    var bookDetailsAppend = "";

    for (var i = 0; i < arrBooks.length; i++) {

        bookDetailsAppend += `
        <tr>
        <th scope='row'>${arrBooks[i].id}</th>
        <td>${arrBooks[i].BookName}</td>
        <td>${arrBooks[i].BookAuthor}</td>
        <td>${arrBooks[i].BookPrice}</td>
        <td>${arrBooks[i].BookQuantity}</td>
        <td>${arrBooks[i].BookIsbnNumber}</td>
        <td>${arrBooks[i].BookPublisher}</td>
        <td>
            <button type='button' data-BookDetailsIndex='${i}' onclick='onClickViewData(this)' class='btn btn-primary ms-2'><i class='bi bi-eye-fill'></i></button>
            <button type='button' data-BookDetailsIndex='${i}' onclick='updateBookDetailsPopup(this)' class='btn btn-success ms-2'><i class='bi bi-pencil-square'></i></button>
            <button type='button' data-BookDetailsIndex='${i}' onclick='onClickDeleteData(this)' class='btn btn-danger ms-2'><i class='bi bi-trash'></i></button>
        </td>
        </tr>`;
    }

    $("#tblBodyBookData").html(bookDetailsAppend);
    $("#tblBooksData").show();
    hideshowShimmer();
    restPageInput();
}

function restPageInput() {
    $("#BookAuthor").val('');
    $("#BookName").val('');
    $("#BookPrice").val('');
    $("#BookQuantity").val('');
    $("#BookIsbnNumber").val('');
    $("#BookPublisher").val('');
    $("#BookDescription").val('');

    $("#bookForm").slideDown(200);
}

function onClickViewData(viewClickedValue) {

    dataBookDetails = parseInt(viewClickedValue.dataset.bookdetailsindex);

    bookDetailslocalStorage = JSON.parse(localStorage.getItem("BookDetails")) || [];

    $("#viewBookName").val(bookDetailslocalStorage[dataBookDetails].BookName);
    $("#viewAuthorName").val(bookDetailslocalStorage[dataBookDetails].BookAuthor);
    $("#viewBookPrice").val(bookDetailslocalStorage[dataBookDetails].BookPrice);
    $("#viewBookQuantity").val(bookDetailslocalStorage[dataBookDetails].BookQuantity);
    $("#viewBookIsbnNumber").val(bookDetailslocalStorage[dataBookDetails].BookIsbnNumber);
    $("#viewBookPublisher").val(bookDetailslocalStorage[dataBookDetails].BookPublisher);
    $("#viewBookDescription").val(bookDetailslocalStorage[dataBookDetails].BookDescription);

    new bootstrap.Modal(document.getElementById('modalViewData')).show();
}

function onClickDeleteData(deleteClickedValue) {

    dataBookDetails = parseInt(deleteClickedValue.dataset.bookdetailsindex);

    new bootstrap.Modal(document.getElementById('modalDeleteBookDetails')).show();
}

function onPopUpClickDelete() {

    $("#tblBodyBookData tr").eq(dataBookDetails).slideUp(400, function(){

        arrBookDetails.splice(dataBookDetails, 1);
        localStorage.setItem("BookDetails", JSON.stringify(arrBookDetails));

        appendArrayDataToTable(arrBookDetails);
    });
}

function updateBookDetailsPopup(updateClickValue) {

    updateBookDetails = parseInt(updateClickValue.dataset.bookdetailsindex);

    $("#editBookName").val(arrBookDetails[updateBookDetails].BookName);
    $("#editAuthorName").val(arrBookDetails[updateBookDetails].BookAuthor);
    $("#editBookPrice").val(arrBookDetails[updateBookDetails].BookPrice);
    $("#editBookQuantity").val(arrBookDetails[updateBookDetails].BookQuantity);
    $("#editBookIsbnNumber").val(arrBookDetails[updateBookDetails].BookIsbnNumber);
    $("#editBookPublisher").val(arrBookDetails[updateBookDetails].BookPublisher);
    $("#editBookDescription").val(arrBookDetails[updateBookDetails].BookDescription);

    new bootstrap.Modal(document.getElementById('modalEditData')).show();
}

function updateBookDetailsData() {

    $("#shimmerLoader").show();
    $("#tblBooksData").hide();

    arrBookDetails[updateBookDetails].BookName = $("#editBookName").val();
    arrBookDetails[updateBookDetails].BookAuthor = $("#editAuthorName").val();
    arrBookDetails[updateBookDetails].BookPrice = $("#editBookPrice").val();
    arrBookDetails[updateBookDetails].BookQuantity = $("#editBookQuantity").val();
    arrBookDetails[updateBookDetails].BookIsbnNumber = $("#editBookIsbnNumber").val();
    arrBookDetails[updateBookDetails].BookPublisher = $("#editBookPublisher").val();
    arrBookDetails[updateBookDetails].BookDescription = $("#editBookDescription").val();

    localStorage.setItem("BookDetails", JSON.stringify(arrBookDetails));
    bookDetailslocalStorage = JSON.parse(localStorage.getItem("BookDetails"));

    appendArrayDataToTable(bookDetailslocalStorage);

    var modal = bootstrap.Modal.getInstance(document.getElementById('modalEditData'));
    modal.hide();
}

function hideshowShimmer() {
    if(!bookDetailslocalStorage || bookDetailslocalStorage.length === 0){
        setTimeout(function() {
            $("#shimmerLoader").fadeOut(500);
            $("#tblBooksData").hide();
        },1000);
    }
    else{
        setTimeout(function() {
            $("#shimmerLoader").fadeOut(500);
            $("#tblBooksData").fadeIn(500);
        },1000);
    }
}