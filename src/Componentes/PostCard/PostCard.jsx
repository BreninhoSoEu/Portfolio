import styles from './PostCard.module.css'

const PostCard = ({ post }) => {
    return(
        <div className={styles.post}>
            <img className={styles.capa} src={`/assets/posts/${post.id}/capa.png`} alt='Imagem do Post' />

            <h2 className={styles.titulo}>{post.title}</h2>

            <button className={styles.botaoLer}>Ler Mais</button>
        </div>
    )
}

export default PostCard;