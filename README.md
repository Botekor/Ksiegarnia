Biblioteka — Aplikacja do zarządzania książkami

Biblioteka to prosta aplikacja webowa umożliwiająca zarządzanie kolekcją książek bez potrzeby backendu. Dane zapisywane są w LocalStorage, dzięki czemu aplikacja działa całkowicie po stronie przeglądarki.
Użytkownik może dodawać, edytować, usuwać oraz przeglądać książki w przejrzystej tabeli.

1. Funkcjonalności

* Dodawanie nowych książek
* Edycja danych książki (modal Bootstrap)
* Podgląd szczegółów książki
* Usuwanie książek z potwierdzeniem
* Zapisywanie danych w LocalStorage
* Walidacja formularza (jQuery Validate)
* Responsywny layout (Bootstrap 5)
* Loader Shimmer podczas operacji
* Przejrzysta tabela książek

2. Dane książki

Każda książka zawiera: Tytuł, Autor, Cena, Ilość, ISBN, Wydawnictwo, Opis

3. Technologie: 

* HTML5
* CSS
* JavaScript
* jQuery
* Bootstrap 5
* DataTables
* jQuery Validate
* LocalStorage API

4. Struktura projektu

📁 biblioteka
 ├── index.html
 ├── style.css
 ├── script.js

6. LocalStorage:

a) Dane zapisywane są pod kluczem: BookDetails

b) Przykładowa struktura danych:

[
  {
    "id": 1,
    "BookName": "Wiedźmin",
    "BookAuthor": "Andrzej Sapkowski",
    "BookPrice": "39.99",
    "BookQuantity": "5",
    "BookIsbnNumber": "123456789",
    "BookPublisher": "SuperNOWA",
    "BookDescription": "Fantasy"
  }
]

6. Funkcjonalności UI

* Dodawanie książki: Wypełnij formularz i kliknij Zatwierdź
* Edycja książki: Kliknij ikonę ołówka w tabeli
* Podgląd książki: Kliknij ikonę oka
* Usuwanie książki: Kliknij ikonę kosza

7. Interfejs
Aplikacja zawiera:

* Formularz dodawania książek
* Tabelę książek
* Modal edycji
* Modal podglądu
* Modal usuwania
* Loader Shimmer
