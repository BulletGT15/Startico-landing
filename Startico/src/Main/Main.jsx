import './Main.scss';
import Header from '../components/Header/Header.jsx';
import MainScreen from './components/MainScreen/MainScreen.jsx';
import Introduction from './components/Introduction/Introduction.jsx';
import Speed from './components/Speed/Speed.jsx';
import Building from './components/Building/Building.jsx';
import Efficient from './components/Efficient/Efficient.jsx';
import Reviews from './components/Reviews/Reviews.jsx';
import Price from './components/Price/Price.jsx';
import Blog from './components/Blog/Blog.jsx';
import Email from './components/Email/Email.jsx';
import Footer from './components/Footer/Footer.jsx';

function Main() {

  return (
    <>
    <Header/>
    <MainScreen/>
    <Introduction/>
    <Speed/>
    <Building/>
    <Efficient/>
    <Reviews/>
    <Price/>
    <Blog/>
    <Email/>
    <Footer/>
    </>
  )
}

export default Main