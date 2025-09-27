import './Header.scss';

function Header() {

  return (
    <>
    <header>
        <img className='logo' src="/src/assets/images/Startico.svg" alt="Startico"/>
        <div className='header-div'>
            <p>Our Story</p>
            <p>Blog</p>
            <p>Contact</p>
            <p>Pricing</p>
            <p>Log in</p>
            <p>Try for free</p>
        </div>
    </header>
    </>
  )
}

export default Header