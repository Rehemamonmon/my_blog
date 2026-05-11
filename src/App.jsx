import Header from "./Header";
import BlogList from "./Bloglist";
import Footer from "./Footer";
import blogPosts from "./Blog";
import "./App.css";


function App() {  return (
    <div>
      <Header />
      <BlogList posts={blogPosts} />
      <Footer />
    </div>
  );
}

export default App;