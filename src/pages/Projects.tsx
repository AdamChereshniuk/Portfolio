import { useState } from "react";
import { projects } from "../helpers/projectsList";
import { ProjectComponent } from "../components/Project/Project";

export const Projects = () => {
    const [currentTab, setCurrentTab] = useState("htmlCssJs"); // htmlCssJs | react | vibecoding
	const htmlCssJsProjects = projects.filter(project => project.tab === "HTML & CSS & JS");
	const reactProjects = projects.filter(project => project.tab === "ReactJS");
	const vibecodingProjects = projects.filter(project => project.tab === "Vibecoding");
	document.title = "Портфолио | Проекты";

	return (
		<main className="section">
			<div className="container">
				<h2 className="title-1">Проекты</h2>
				<ul className="tabs">
					<li className={`tab ${currentTab === "htmlCssJs" && "active"}`} onClick={() => setCurrentTab("htmlCssJs")}>
						<span>HTML/CSS/JS</span>
					</li>
					<li className={`tab ${currentTab === "react" && "active"}`} onClick={() => setCurrentTab("react")}>
						<span>ReactJS</span>
					</li>
					<li className={`tab ${currentTab === "vibecoding" && "active"}`} onClick={() => setCurrentTab("vibecoding")}>
						<span>Вайбкодинг (ИИ)</span>
					</li>
				</ul>
				<ul className="projects">
					{currentTab === "htmlCssJs" && htmlCssJsProjects.map((project, index) => <ProjectComponent key={index} project={project} />)}
					{currentTab === "react" && reactProjects.map((project, index) => <ProjectComponent key={index} project={project} />)}
					{currentTab === "vibecoding" && vibecodingProjects.map((project, index) => <ProjectComponent key={index} project={project} />)}
				</ul>
			</div>
		</main>
	);
};