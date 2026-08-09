// 📚 Rosebound — Ma PAL

function addBook() {

    const titleInput = document.getElementById("bookTitle");
    const authorInput = document.getElementById("bookAuthor");
    const genreInput = document.getElementById("bookGenre");
    const pal = document.getElementById("palBooks");

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const genre = genreInput.value;

    if (title === "") {
        alert("Écris le nom du livre 📚🩷");
        return;
    }

    if (author === "") {
        alert("Ajoute le nom de l'auteur ✍️🩷");
        return;
    }

    if (genre === "") {
        alert("Choisis un genre 📚🎀");
        return;
    }

    const book = document.createElement("div");

    book.style.background = "#fff7fb";
    book.style.border = "2px solid #f3b1cc";
    book.style.borderRadius = "18px";
    book.style.padding = "15px";
    book.style.textAlign = "center";
    book.style.boxShadow =
        "0 5px 15px rgba(170,70,120,0.12)";

    book.innerHTML = `
        <div style="font-size: 32px;">
            📖
        </div>

        <h3 style="
            color: #a33d6a;
            margin: 8px 0;
        ">
            ${title}
        </h3>

        <p style="
            color: #9b5c7c;
            margin-bottom: 5px;
        ">
            ✍️ ${author}
        </p>

        <p style="
            color: #d45b91;
            font-size: 13px;
            margin-bottom: 12px;
        ">
            🏷️ ${genre}
        </p>

        <button
            onclick="this.parentElement.remove()"
            style="
                border: none;
                background: #f08ab5;
                color: white;
                padding: 7px 13px;
                border-radius: 20px;
                cursor: pointer;
            "
        >
            🗑️ Supprimer
        </button>
    `;

    pal.appendChild(book);

    titleInput.value = "";
    authorInput.value = "";
    genreInput.value = "";
}   