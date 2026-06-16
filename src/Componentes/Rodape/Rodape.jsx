import styles from "./Rodape.module.css"
import marcaRegistrada from "../../assets/marca_registrada.svg"

const Rodape = () => {
    return(
        <footer className={styles.rodape}>
            <img src={marcaRegistrada} className={styles.marcaRegistrada} />
            Desenvolvido pelos alunos do curso de desenvolvimento de sistemas do Sesi/Senai
        </footer>
    )
}

export default Rodape