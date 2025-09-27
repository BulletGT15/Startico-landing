import './Price.scss';
import { PriceCard } from './Price.js';

function Price() {

  return (
    <>
    <section className='Price'>
        <p>Pricing</p>
        <p>Pricing plans</p>
        <p>Suspendisse mattis porttitor gravida et malesuada fames.</p>
        <div className='Price-container'>
            {PriceCard.map((item) =>(
                <div key={item.id} className='Price-container-inside'>
                    <p>{item.plan} plan</p>
                    <p>{item.priceMo} /mo</p>
                    <p>or {item.priceYe} yearly</p>
                    <div className='Price-card-line'></div>
                    <p>includes:</p>
                    <p><div className='Price-card-circle'></div> {item.include1}</p>
                    <p><div className='Price-card-circle'></div> {item.include2}</p>
                    <p><div className='Price-card-circle'></div> {item.include3}</p>
                    <p><div className='Price-card-circle'></div> {item.include4}</p>
                    <p><div className='Price-card-circle'></div> {item.include5}</p>
                    <button>Get started</button>
            </div>
            ))}
        </div>
    </section>
    </>
  )
}

export default Price