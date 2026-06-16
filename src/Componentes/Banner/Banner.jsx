import styles from "./Banner.module.css"
import minhaFoto from "./../../assets/minhafoto.jpg"
import circuloColorido from "../../assets/circulo_colorido.png"

const Banner = () => {
    return(
        <div className={styles.banner}>
            <div>
                <h1 className={styles.titulo}>Este é o meu portfólio</h1>

                <p className={styles.paragrafo}>Me chamo Breninho e sou um estudante de desenvolvimento de sistemas.</p>
            </div>

            <div className={styles.imagens}>
                <img className={styles.circuloColorido} src={circuloColorido} alt="Círculo Colorido" />
                <img className={styles.minhaFoto} src={minhaFoto} alt="Eu" />
            </div>
        </div>

        
    )
}

export default Banner