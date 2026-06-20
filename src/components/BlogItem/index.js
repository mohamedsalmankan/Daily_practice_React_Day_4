// Write your JS code here
import {Link} from 'react-router-dom'
import './index.css'

const BlogItem = props => {
  const {blogData} = props
  const {id, author, imageUrl, avatarUrl, title, topic} = blogData
  return (
    <Link to={`/blogs/${id}`} className="item-link">
      <div className="BlogItem-container">
        <div className="img-container">
          <img src={imageUrl} className="img" />
        </div>
        <div className="discription-container">
          <h1 className="discription-heading">{topic}</h1>
          <h4 className="discription-title">{title}</h4>
          <div className="discription-profile">
            <img src={avatarUrl} className="avatarUrl" alt={author} />
            <p className="author">{author}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default BlogItem
