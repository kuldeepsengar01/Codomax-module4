const API = "http://localhost:3000/api";


// ======================================================
// REGISTER USER
// ======================================================

async function registerUser(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !mobile || !password) {
        alert("Please Fill All Details");
        return;
    }

    try {

        const response = await fetch(`${API}/user/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify({
                name,
                email,
                mobile,
                password
            })

        });


        const data = await response.json();


        if (!response.ok) {

            alert(data.message || "Registration Failed");

            return;
        }


        alert(data.message || "User Created Successfully");

        window.location.href = "login.html";


    } catch (error) {

        console.error("Register Error:", error);

        alert("Server Error. Please try again.");

    }

}



// ======================================================
// LOGIN USER
// ======================================================

async function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;


    if (!email || !password) {

        alert("Please Enter Email And Password");

        return;
    }


    try {

        const response = await fetch(`${API}/user/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "include",

            body: JSON.stringify({
                email,
                password
            })

        });


        const data = await response.json();


        if (!response.ok) {

            alert(data.message || "Login Failed");

            return;
        }


        alert(data.message || "Login Successfully");


        // Login ke baad home page

        window.location.href = "home.html";


    } catch (error) {

        console.error("Login Error:", error);

        alert("Server Error. Please try again.");

    }

}



// ======================================================
// GET USER PROFILE
// ======================================================

async function getProfile() {

    try {

        const response = await fetch(
            `${API}/user/profile`,
            {
                method: "GET",

                credentials: "include"
            }
        );


        const data = await response.json();


        if (!response.ok) {

            alert(data.message || "Please Login First");

            window.location.href = "login.html";

            return;
        }


        const user = data.user;


        // User Name

        const userName =
            document.getElementById("userName");

        if (userName) {

            userName.innerText = user.name;

        }


        // Email

        const userEmail =
            document.getElementById("userEmail");

        if (userEmail) {

            userEmail.innerText = user.email;

        }


        // Mobile

        const userMobile =
            document.getElementById("userMobile");

        if (userMobile) {

            userMobile.innerText = user.mobile;

        }


        // Initial

        const userInitial =
            document.getElementById("userInitial");

        if (userInitial) {

            userInitial.innerText =
                user.name.charAt(0).toUpperCase();

        }


        // Get user's blogs

        getUserBlogs(user._id);


    } catch (error) {

        console.error("Profile Error:", error);

    }

}



// ======================================================
// CREATE BLOG
// ======================================================

async function createBlog(event) {

    event.preventDefault();


    const title =
        document.getElementById("title").value.trim();


    const content =
        document.getElementById("content").value.trim();


    if (!title || !content) {

        alert("Title And Content Required");

        return;
    }


    try {

        const response = await fetch(
            `${API}/blog/create-blog`,
            {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                // 🔥 VERY IMPORTANT
                // JWT Cookie backend ko send hogi

                credentials: "include",

                body: JSON.stringify({

                    title,
                    content

                })

            }
        );


        const data = await response.json();


        if (!response.ok) {

            alert(data.message || "Blog Create Failed");


            // Agar login nahi hai

            if (response.status === 401) {

                window.location.href = "login.html";

            }

            return;
        }


        alert(
            data.message ||
            "Blog Created Successfully"
        );


        window.location.href = "home.html";


    } catch (error) {

        console.error("Create Blog Error:", error);

        alert("Server Error. Please try again.");

    }

}



// ======================================================
// GET ALL BLOGS
// ======================================================

async function getAllBlogs() {

    try {

        const response =
            await fetch(`${API}/blog/all-blogs`);


        const data =
            await response.json();


        if (!response.ok) {

            alert(data.message || "Unable To Fetch Blogs");

            return;
        }


        const container =
            document.getElementById("blogsContainer");


        if (!container) {

            return;

        }


        container.innerHTML = "";


        if (
            !data.blogs ||
            data.blogs.length === 0
        ) {

            container.innerHTML = `

                <div class="col-span-full bg-white p-10 rounded-2xl shadow text-center">

                    <h2 class="text-2xl font-bold">
                        No Blogs Found
                    </h2>

                    <p class="text-gray-500 mt-2">
                        Be the first person to create a blog.
                    </p>

                </div>

            `;

            return;

        }


        data.blogs.forEach(blog => {


            const card =
                document.createElement("div");


            card.className =
                "bg-white p-6 rounded-2xl shadow hover:shadow-xl transition";


            const authorName =
                blog.author?.name ||
                "Anonymous";


            card.innerHTML = `

                <h2 class="text-2xl font-bold text-gray-800">

                    ${escapeHTML(blog.title)}

                </h2>


                <p class="text-gray-600 mt-3">

                    ${escapeHTML(blog.content)}

                </p>


                <div class="mt-6 flex justify-between items-center">

                    <div>

                        <p class="text-sm font-semibold">

                            By ${escapeHTML(authorName)}

                        </p>


                        <p class="text-xs text-gray-400 mt-1">

                            ${formatDate(blog.createdAt)}

                        </p>

                    </div>


                    <a
                        href="blog.html?id=${blog._id}"
                        class="bg-black text-white px-4 py-2 rounded-lg">

                        Read More

                    </a>

                </div>

            `;


            container.appendChild(card);

        });


    } catch (error) {

        console.error("Get Blogs Error:", error);

    }

}



// ======================================================
// GET USER BLOGS
// ======================================================

async function getUserBlogs(userId) {

    try {

        const response =
            await fetch(
                `${API}/blog/user/${userId}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            console.log(data.message);

            return;

        }


        const container =
            document.getElementById(
                "userBlogsContainer"
            );


        if (!container) {

            return;

        }


        container.innerHTML = "";


        if (
            !data.blogs ||
            data.blogs.length === 0
        ) {

            container.innerHTML = `

                <div class="bg-white p-8 rounded-2xl shadow text-center">

                    <h2 class="text-xl font-bold">
                        No Blogs Yet
                    </h2>


                    <p class="text-gray-500 mt-2">
                        You haven't created any blog.
                    </p>


                    <a
                        href="createblog.html"
                        class="inline-block mt-5 bg-black text-white px-5 py-2 rounded-lg">

                        Create Blog

                    </a>

                </div>

            `;

            return;

        }


        data.blogs.forEach(blog => {


            const card =
                document.createElement("div");


            card.className =
                "bg-white p-6 rounded-2xl shadow";


            card.innerHTML = `

                <h2 class="text-xl font-bold">

                    ${escapeHTML(blog.title)}

                </h2>


                <p class="text-gray-600 mt-3">

                    ${escapeHTML(blog.content)}

                </p>


                <p class="text-xs text-gray-400 mt-5">

                    ${formatDate(blog.createdAt)}

                </p>

            `;


            container.appendChild(card);

        });


    } catch (error) {

        console.error("User Blogs Error:", error);

    }

}



// ======================================================
// GET SINGLE BLOG
// ======================================================

async function getSingleBlog() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const blogId =
        params.get("id");


    if (!blogId) {

        alert("Blog ID Not Found");

        return;

    }


    try {

        const response =
            await fetch(
                `${API}/blog/${blogId}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            alert(
                data.message ||
                "Blog Not Found"
            );

            return;

        }


        const blog =
            data.blog;


        const title =
            document.getElementById(
                "blogTitle"
            );


        const content =
            document.getElementById(
                "blogContent"
            );


        const author =
            document.getElementById(
                "blogAuthor"
            );


        const date =
            document.getElementById(
                "blogDate"
            );


        if (title) {

            title.innerText =
                blog.title;

        }


        if (content) {

            content.innerText =
                blog.content;

        }


        if (author) {

            author.innerText =
                blog.author?.name ||
                "Anonymous";

        }


        if (date) {

            date.innerText =
                formatDate(blog.createdAt);

        }


    } catch (error) {

        console.error(
            "Single Blog Error:",
            error
        );

    }

}



// ======================================================
// DATE FORMAT
// ======================================================

function formatDate(date) {

    if (!date) {

        return "";

    }


    return new Date(date).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}



// ======================================================
// SECURITY
// ======================================================

function escapeHTML(text) {

    if (!text) {

        return "";

    }


    return String(text)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

}