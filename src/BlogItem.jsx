function BlogItem({ title, content, author  }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{content}</p>
      <p><small>By {author }</small></p>
    </div>
  );
}

export default BlogItem;    