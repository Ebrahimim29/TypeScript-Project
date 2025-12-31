import { getOnePostService, getPostService } from "./services.js";
import type { PostListItemType } from "./types.js";

// console.log("Hello My Friends...");

// const getPosts = async () => {
//     const res = await getPostService()
//     const posts = await res.json()
//     // console.log(posts); 
//     const rootElem = document.getElementById("root") 
//     if (rootElem) {
//         rootElem.innerHTML = posts[0].body
//     }  
// }


const getPosts = async () => {
    const res = await getOnePostService(1)
    const post : PostListItemType = await res.json()
    const rootElem = document.getElementById("root")
    if (rootElem) {
        rootElem.innerHTML = post.title
    }
}



setTimeout(() => {
    getPosts()
},3000)
