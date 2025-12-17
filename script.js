let likes = 0;

function likePost() {
    likes++;
    document.getElementById("likeCount").innerText = likes;
}

function addComment() {
    let text = document.getElementById("commentInput").value;

    if (text !== "") {
        let li = document.createElement("li");
        li.innerText = text;
        document.getElementById("commentList").appendChild(li);
        document.getElementById("commentInput").value = "";
    }
}
s