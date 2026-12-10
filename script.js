let page = 1;

function next() {
    if (page < 81) {
        page += 2;
        show();
    }
}

function back() {
    if (page > 1) {
        page -= 2;
        show();
    }
}

function show() {
    left.src = (page - 1) + ".png";
    right.src = page + ".png";

    if (page == 1) {
        left.removeAttribute("src");
    }

    if (page == 81) {
        right.removeAttribute("src");
    }
}
