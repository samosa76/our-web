import { Link, useNavigate } from 'react-router-dom'
import style from './Home.module.css'
import Navbar from '../../Component/Navbar/Navbar';

function Home() {

    const navigate = useNavigate();

    function goToProfile() {
        navigate("/ini")
    }

    function goToPost() {
        alert('Go To Post')
    }

    return (
        <div className={style.container}>
            <Navbar />
            <h1>Home Pages</h1>

            <div className={`${style.btn_next} ${style.flex_center}`} onClick={goToProfile}>
                <h2>Go To Profile</h2>
            </div>

            <div className={`${style.btn_next} ${style.flex_center}`} onClick={goToPost}>
                <h2>Go To Post</h2>
            </div>



            <Link to="/Search" className={style.link}>
                <div className={`${style.btn_next} ${style.flex_center}`}>
                    <h2>Go To Search</h2>
                </div>
            </Link>


        </div>
    )
}

export default Home;