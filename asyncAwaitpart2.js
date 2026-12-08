function fetchPostData () {
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve("Post Data fetched")
        }, 2000);
    })
}
function fetchCommentData () {
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve("Post Data fetched")
        }, 3000);
    })
}
fetchCommentData().then((data) => {
    console.log(data);
});

async function getBlogData () {
    try {
        console.log("Fetching blog data");
        /* const blogData =  await fetchPostData()
        const commentData =  await fetchCommentData() */
        const [postData, commentData] = await Promise.all([fetchPostData(), fetchCommentData()])
        console.log(blogData);
        console.log(commentData);
        console.log("fetch complete");
        
    } catch (error) {
        console.log("Error fetching Blog Data", error);
        
    }
}
 getBlogData();