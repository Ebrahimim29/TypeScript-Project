import type { createPostRqParamsType } from "./types"

export const getPostService = () => {
    return fetch('https://jsonplaceholder.typicode.com/posts')
}

export const getOnePostService = (postId: number) => {
    return fetch(
        `https://jsonplaceholder.typicode.com/posts/${postId}`
    )
}

export const createOnePostService = (params: createPostRqParamsType) => {
    return fetch(
        `https://jsonplaceholder.typicode.com/posts`,
        {
            method: "POST",
            body: JSON.stringify(params)
        }
    )
}