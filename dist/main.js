import { getPostService } from "./services";
console.log("Hello My Friends...");
const getPosts = async () => {
    const res = await getPostService();
    const posts = await res.json();
    // console.log(posts); 
    const rootElem = document.getElementById("root");
    if (rootElem) {
        rootElem.innerHTML = posts[0].body;
    }
};
setTimeout(() => {
    getPosts();
}, 3000);
//# sourceMappingURL=main.js.map