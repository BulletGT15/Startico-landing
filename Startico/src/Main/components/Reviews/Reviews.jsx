import './Reviews.scss';
import { ReviewTextData } from './Review.js';

function Reviews() {

  return (
    <>
    <section className='Reviews'>
        <p>A words from our customers</p>
        <p>Eu turpis vel, maximus condimentum turpis faucibus dictum accumsan.</p>
        <div>
            <div className='Reviews-container'>
                {ReviewTextData.map((item) => (
                    <div key={item.id} className='Reviews-container-inside'>
                        <img src="src/Main/components/Reviews/images/star.svg" alt="Звезда"/>
                        <img src="src/Main/components/Reviews/images/star.svg" alt="Звезда"/>
                        <img src="src/Main/components/Reviews/images/star.svg" alt="Звезда"/>
                        <img src="src/Main/components/Reviews/images/star.svg" alt="Звезда"/>
                        <img src="src/Main/components/Reviews/images/star.svg" alt="Звезда"/>
                        <p>{item.textReview}</p>
                        <div className='Reviews-container-inside-author'>
                            <img src={item.photo} alt="Комментатор"/>
                            <p>{item.textAuthor} <br/> <span>{item.textAuthorN}</span></p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    </>
  )
}

export default Reviews