import BlogItem from "./BlogItem";

function BlogList({ posts }) {
    return (
        <div>
            {posts.map((post) => (
                <BlogItem
                    key={post.id}
                    title={post.title}
                    content={post.content}
                    author={post.author}
                />
            ))}
        </div>
    );
}

export default BlogList;