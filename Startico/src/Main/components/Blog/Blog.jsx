import './Blog.scss';
import { BlogCard } from './Blog.js';

function Blog() {

  return (
    <>
    <section className='Blog'>
        <p>Blog</p>
        <p>Our latest blogs</p>
        <p>Accumsan semper euismod dolor vitae metus.</p>
        <div className='Blog-container'>
            {BlogCard.map((item)=>(
                <div key={item.id} className='Blog-card'>
                    <img src={item.photo} alt="preview"/>
                    <p>{item.category}</p>
                    <p>{item.readTime}</p>
                    <p>{item.tittle}</p>
                    <p>{item.description}</p>
                    <p><img src="src/Main/components/Blog/images/link.svg" alt="link"/> Read more</p>
                </div> 
            ))}
        </div>
        <button>View all</button>
    </section>
    </>
  )
}

export default Blog