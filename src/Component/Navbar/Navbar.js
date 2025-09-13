import { Link } from 'react-router-dom'
import style from './Navbar.module.css'

function Navbar() {
    return (
        <div className={`${style.container_navbar} ${style.flex_center}`}>
            <div className={style.nav_logo}>
                <div className={style.circle_logo}></div>
            </div>
            <div className={style.nav_menus}>
                <ul className={style.flex_center}>
                    <Link to="/" className={style.text_link}>
                        <li>Home</li>
                    </Link>

                    <Link to="/Post" className={style.text_link}>
                        <li>Post</li>
                    </Link>

                    <Link to="/Search" className={style.text_link}>
                        <li>Search</li>
                    </Link>

                    <Link to="/Profile" className={style.text_link}>
                        <li>Profile</li>
                    </Link>

                </ul>
            </div>
        </div>
    )
}

export default Navbar