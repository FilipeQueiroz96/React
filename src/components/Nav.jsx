import ItemNav from "./ItemNav"
import './styles/Nav.css'

function Nav(){
    return(
<>
<ItemNav href='#' item='Home'/>
<ItemNav href='#' item='Sobre'/>
<ItemNav href='#' item='Produtos'/>
<ItemNav href='#' item='Contato'/>
</>

    )
}

export default Nav