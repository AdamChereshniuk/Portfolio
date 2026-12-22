export const Contacts = () => {
    document.title = "Портфолио | Контакты";

    return (
		<main className="section">
			<div className="container">
				<h1 className="title-1">Контакты</h1>

				<ul className="content-list">
					<li className="content-list__item">
						<h2 className="title-2">Город</h2>
						<p>Барнаул, Россия</p>
					</li>
					
					<li className="content-list__item">
						<h2 className="title-2">Telegram / WhatsApp</h2>
						<p>
							<a href="https://t.me/chereshniukweb" target="_blank" rel="noreferrer">@chereshniukweb</a>
							<span> / </span>
							<a href="https://api.whatsapp.com/send/?phone=79132421225" target="_blank" rel="noreferrer">+7 (913) 242-12-25</a>
						</p>
					</li>

					<li className="content-list__item">
						<h2 className="title-2">Email</h2>
						<p>
							<a href="mailto:adamchereshniuk@gmail.com" target="_blank" rel="noreferrer">adamchereshniuk@gmail.com</a>
						</p>
					</li>
				</ul>
			</div>
		</main>
	);
};