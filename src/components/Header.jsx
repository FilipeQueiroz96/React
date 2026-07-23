import Nav from './Nav.jsx'
import logoDigital from '../assets/logo.png'
import './styles/Header.css'


function Header(){

    return(
       <>
       <main>
        
        <img src={logoDigital} alt="" />
       <Nav/>
       
       </main>
       </> 

    )
}

export default Header