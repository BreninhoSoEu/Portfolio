import PostModelo from "../../Componentes/PostModelo/PostModelo";
import fotoCapa from "../../assets/sobre_mim_capa.png";
const SobreMim = () => {
    return(
        <PostModelo 
        fotoCapa={fotoCapa}
        titulo="Sobre Mim"
        >
        
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eveniet dolore nam corporis perferendis nemo reprehenderit tenetur delectus, neque, commodi, beatae voluptas possimus. Excepturi sunt veritatis ea hic molestiae tenetur esse!</p>
        
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae, optio fuga, tempora nisi quasi ipsam eveniet aperiam, sint architecto nemo harum consequuntur delectus. Fuga, libero explicabo suscipit vero quae impedit!</p>
        
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo deleniti possimus ad quam excepturi aperiam impedit sapiente illo dolorem culpa, quos optio officiis explicabo ex? Dicta enim quis corporis provident?</p>
        
        </PostModelo>
    )
    
}

export default SobreMim