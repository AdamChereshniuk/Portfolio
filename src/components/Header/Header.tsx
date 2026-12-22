import { NavLink } from "react-router-dom";
import cv from "../../img/cv.pdf";
import "./style.css";

export const Header = () => {
    return (
        <header className="header">
			<div className="container">
				<h1 className="header__title">
					<strong>Добрый день! Меня зовут <em>Адам</em>, я Frontend-разработчик.</strong>
				</h1>
				<div className="header__text">
					<p>Создаю не просто красивые лендинги, а сайты, которые приносят результат.</p>
				</div>
				<div className="header__btns">
					<a className="btn" href={cv} download>Скачать резюме</a>
					<NavLink className="btn-outline" to="/Portfolio/projects/">Посмотреть проекты</NavLink>
				</div>
			</div>
		</header>
    );
};