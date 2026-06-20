import {Component} from 'react'
import BlogItem from '../BlogItem'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

class BlogList extends Component {
  state = {
    isLoading: true,
    blogData: [],
  }

  componentDidMount() {
    this.getBlogData()
  }

  getBlogData = async () => {
    const response = await fetch('https://apis.ccbp.in/blogs')
    const data = await response.json()

    const updatedBlogData = data.map(eachItem => ({
      author: eachItem.author,
      avatarUrl: eachItem.avatar_url,
      id: eachItem.id,
      imageUrl: eachItem.image_url,
      title: eachItem.title,
      topic: eachItem.topic,
    }))

    this.setState({
      blogData: updatedBlogData,
      isLoading: false,
    })
  }

  render() {
    const {blogData, isLoading} = this.state

    return (
      <div className="Home-card-container">
        {isLoading ? (
          <Loader
            type="TailSpin"
            data-testid="loader"
            color="#00BFFF"
            height={50}
            width={50}
          />
        ) : (
          blogData.map(eachItem => (
            <BlogItem
              key={eachItem.id}
              blogData={eachItem}
            />
          ))
        )}
      </div>
    )
  }
}


export default BlogList