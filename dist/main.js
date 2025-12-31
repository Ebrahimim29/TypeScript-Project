import { getOnePostService, getPostService } from "./services";
const getPosts = async () => {
    const res = await getOnePostService(1);
    const post = await res.json();
    const rootElem = document.getElementById("root");
    if (rootElem) {
        rootElem.innerHTML = post.title;
    }
};
setTimeout(() => {
    getPosts();
}, 3000);
//# sourceMappingURL=main.js.map