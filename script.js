// Object + Nested Object + Methods + this
let cinemaZone = {
    name: "CinemaZone",
    course: "IS101",
    movie: {
        title: "Inception",
        year: 2010,
        rating: 8.8,
        favorite: false
    },
    showInfo: function () {
        console.log("Site: " + this.name);
        console.log("Movie: " + this.movie.title);
    },
    addFavorite: function () {
        this.movie.favorite = true;
        let btn = document.getElementById("fav-btn");
        let msg = document.getElementById("fav-message");
        if (btn) {
            btn.innerText = "في المفضلة";
        }
        if (msg) {
            msg.innerText = "تمت إضافة " + this.movie.title;
        }
    }
};

cinemaZone.showInfo();

// ربط زرار المفضلة في details.html
let favBtn = document.getElementById("fav-btn");
if (favBtn) {
    favBtn.onclick = function () {
        cinemaZone.addFavorite();
    };
}

// Object لإدارة قائمة المشاهدة في watchlist.html
let watchlist = {
    addItem: function () {
        let input = document.getElementById("watch-input");
        let list = document.getElementById("watch-list");
        if (!input || !list) {
            return;
        }
        if (input.value == "") {
            alert("اكتب اسم الفيلم");
            return;
        }
        list.innerHTML = list.innerHTML + "<li>" + input.value + "</li>";
        input.value = "";
    }
};

let addWatchBtn = document.getElementById("add-watch-btn");
if (addWatchBtn) {
    addWatchBtn.onclick = function () {
        watchlist.addItem();
    };
}

// التحقق من الفورم في contact.html + مثال delete
let contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.onsubmit = function () {
        let nameInput = document.getElementById("user-name");
        let emailInput = document.getElementById("user-email");
        let result = document.getElementById("form-result");

        if (nameInput.value == "" || emailInput.value == "") {
            result.innerText = "اكتب الاسم والبريد الإلكتروني";
            return false;
        }

        let msgObj = {
            sender: nameInput.value,
            email: emailInput.value,
            temp: "draft"
        };
        delete msgObj.temp;
        console.log(msgObj);

        result.innerText = "تم الإرسال يا " + msgObj.sender;
        return false;
    };
}