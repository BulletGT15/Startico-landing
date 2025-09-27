import './Email.scss';

function Email() {

  return (
    <>
    <section className='Email'>
        <div className='Email-container'>
            <p>Stay up to date with the latest news from the Startup world!</p>
            <p>Etiam volutpat ligula nec orci egestas, at porta massa tempor. Proin rutrum, purus in convallis pharetra, risus leo sagittis.</p>
            <div className='Email-container-input'>
                <input type="email" name="email" id="email" placeholder='Enter you email'/>
                <button>Subscribe</button>
            </div>
            <p>By clicking Subscribe you're confirming that you agree with our Terms and Conditions.</p>
        </div>
    </section>
    </>
  )
}

export default Email