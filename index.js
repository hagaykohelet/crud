const fname = document.getElementById("name")
const code = document.getElementById("code")

function postData() {
    fetch("http://localhost:3000/post", {
        method: "POST",
        body: JSON.stringify({
            name: fname.value,
            code: code.value
        }),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
        .then((response) => response.json())
        .then((json) => console.log(json));
}

