// const student = {
//     name: "Sajjad",
//     age: 22,
//     roll: 33,
//     semester: 6,
//     isRich: false,
//     friends: ["Alif", "Kajol", "Maruf"]
// }
// console.log(student, typeof student);

// const studentJSON = JSON.stringify(student); // object --> JSON
// console.log(studentJSON, typeof studentJSON); 

// const studentWithoutJSON = JSON.parse(studentJSON); // JSON --> object
// console.log(studentWithoutJSON, typeof studentWithoutJSON);

// demo JSON script
// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json))

document.getElementById("load-btn").
    addEventListener("click", function () {
        fetch('https://jsonplaceholder.typicode.com/todos/1')
            .then(response => response.json())  // Executed if Promise Fulfilled
            .then(json => console.log("Data: ", json))
            .catch(err => console.log("Error: ", err)) // If Promise rejected the show error
    })

/**
 * API থেকে ডাটা নিয়ে এসে এইচটিএমএল UI তে ডিসপ্লে করাঃ
 */
// fetch data from API
const loadPosts= () => {
    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res => res.json())
        .then(post => {
            // console.log("Posts: ", post);
            displayPost(post);
        })
        .catch(error => console.log("Error: ", error))
}

const displayPost = (post) => {
    // 1. get the container
    const postContainer = document.getElementById("post-container");
    // click korle ager sob data remove kore dibe, then notun data load korbe
    postContainer.innerHTML = "";

    post.forEach(element => {
        // console.log(element);
        // 2. create element
        const postCard = document.createElement("div");
        postCard.innerHTML = `
            <div class="post-card">
                <h2>${element.title}</h2>
                <p>${element.body}</p>
            </div>
        `
        // console.log(listItem);
        // 3. add to the container
        postContainer.appendChild(postCard);
    });
}

// show post without click button
loadPosts();