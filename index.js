
const post = document.getElementById("post")

const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]


for(let i = 0; i < posts.length; i++){
    post.innerHTML += `<div class="post">
                        <section class="container-poster">

                            <div class="section-intro">
                                <img class="poster-img" src=${posts[i].avatar}>
                                <p><b>${posts[i].name}</b><br><span class="text-small">${posts[i].location}</span></p>
                            </div>
                
                        </section>

                        <section class="section-post">

                            <img class="post-img" src=${posts[i].post}>

                            <div class="interaction-elements">
                                <img src="images/icon-heart.png">
                                <img src="images/icon-comment.png">
                                <img src="images/icon-dm.png">
                            </div>

                            <p>${posts[i].likes} likes</p>
                            <p><b>${posts[i].username}</b>${posts[i].comment}</p>
        
                        </section>
                    </div>`
}

 