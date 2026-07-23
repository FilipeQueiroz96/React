import './styles/ItemNav.css'

function ItemNav({href, item}){
    return(
<>
<li>
    <a href={href}>{item}</a>
</li>
</>
    )
}

export default ItemNav