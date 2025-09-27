import './MainScreen.scss';

function MainScreen() {

  return (
    <>
    <main>
        <div className='main-container'>
            <h1>Head start your business today!</h1>
            <p>Consectetur adipiscing elit. Integer sagittis quam magna, quis sollicitudin lorem ornare ut. Nulla et scelerisque mauris.</p>
            <button>Get started</button>
            <button>Try for free &gt;</button>
            <div>
                <img src="src/Main/components/MainScreen/images/logoipsum1.svg" alt="logoipsum"/>
                <img src="src/Main/components/MainScreen/images/logoipsum2.svg" alt="logoipsum"/>
                <img src="src/Main/components/MainScreen/images/logoipsum3.svg" alt="logoipsum"/>
                <img src="src/Main/components/MainScreen/images/logoipsum4.svg" alt="logoipsum"/>
            </div>
        </div>
    </main>
    </>
  )
}

export default MainScreen