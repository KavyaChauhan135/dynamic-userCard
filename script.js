const form = document.getElementById("userForm")
const cardContainer = document.getElementById("cardContainer")

const users = [
    {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        image: "https://picsum.photos/id/1011/200/200"
    },
    {
        name: "Priya Singh",
        email: "priya@example.com",
        image: "https://picsum.photos/id/1025/200/200"
    },
    {
        name: "Amit Kumar",
        email: "amit@example.com",
        image: "https://picsum.photos/id/1005/200/200"
    },
    {
        name: "Neha Verma",
        email: "neha@example.com",
        image: "https://picsum.photos/id/1012/200/200"
    },
    {
        name: "Rohan Gupta",
        email: "rohan@example.com",
        image: "https://picsum.photos/id/1027/200/200"
    },
    {
        name: "Anjali Mehta",
        email: "anjali@example.com",
        image: "https://picsum.photos/id/1028/200/200"
    },
    {
        name: "Vikram Patel",
        email: "vikram@example.com",
        image: "https://picsum.photos/id/1035/200/200"
    },
    {
        name: "Sneha Kapoor",
        email: "sneha@example.com",
        image: "https://picsum.photos/id/1041/200/200"
    }
]


function renderUsers() {
    cardContainer.innerHTML = ''

    users.forEach((elem, index) => {
        cardContainer.innerHTML += `
        <div class="card">
            <img src="${elem.image}" alt="User Image">
            <h3>${elem.name}</h3>
            <p>${elem.email}</p>
            <div class="btn-box">
                <button onclick ='editCard(${index})' class="edit-btn">Edit</button>
                <button onclick ='deleteCard(${index})' class="delete-btn">Delete</button>
            </div>
        </div>
    `
    })
}

renderUsers()

form.addEventListener("submit", function (e) {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const image = document.getElementById("imageurl").value

    if (!name || !email || !image) {
        alert("Please fill all fields")
        return
    }

    users.push({
        name,
        email,
        image,
    })

    renderUsers()
    form.reset()
})

const deleteCard = (index) => {
    users.splice(index, 1)
    renderUsers()
}

const editCard = (index) => {
    const newName = prompt("Enter new name:", users[index].name)
    const newEmail = prompt("Enter new email:", users[index].email)
    const newImage = prompt("Enter new image URL:", users[index].image)

    if (newName !== null && newEmail !== null && newImage !== null) {
        users[index] = {
            name: newName,
            email: newEmail,
            image: newImage
        }

        renderUsers()
    }
}

