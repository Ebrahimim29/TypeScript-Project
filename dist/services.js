export const getPostService = () => {
    return fetch('https://jsonplaceholder.typicode.com/posts');
};
export const getOnePostService = (postId) => {
    return fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
};
//# sourceMappingURL=services.js.map