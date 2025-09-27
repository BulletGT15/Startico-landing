import './Efficient.scss';

function Efficient() {

  return (
    <>
    <section className='Efficient'>
        <div className='container-Efficient-1'>
            <p>Efficient</p>
            <p>Straight to the point</p>
            <p>Vivamus ante dolor, condimentum eget dignissim vitae, malesuada sed urna. Aenean consequat risus tortor, quis porta.</p>
            <div>
                <img src="src/Main/components/Efficient/images/non.svg" alt="No meetings" />
                <p>No meetings</p>
                <p>Porta non eros. Ut finibus viverra neque, sed vestibulum tellus volutpat ac cras at massa.</p>
            </div>
            <div>
                <img src="src/Main/components/Efficient/images/time.svg" alt="24/7 customer support" />
                <p>24/7 customer support</p>
                <p>Praesent consequat erat in orci lobortis, in accumsan orci vestibulum nam et dictum.</p>
            </div>
            <div>
                <button>Get started</button>
                <button>Try for free &gt;</button>
            </div>
        </div>
        <div className='container-Efficient-2'>
            <img src="src/Main/components/Efficient/images/frame.svg" alt="Productivity" />
        </div>
    </section>
    </>
  )
}

export default Efficient