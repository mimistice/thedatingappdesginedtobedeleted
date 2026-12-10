let page = 1;

function next() {
    if (page < 79) {
        page = page + 2;
        show();
    }
}

function back() {
    if (page > 1) {
        page = page - 2;
        show();
    }
}

function show() {
    left.src = "pages/" + (page - 1) + ".png";
    right.src = "pages/" + page + ".png";

    if (page == 1) {
        left.removeAttribute("src");
    }
}