import "./presentation/styles/site.css";
import { createTokyoClock } from "./infrastructure/clock/tokyo-clock.js";
import { bindHomePage } from "./presentation/home/bind-home-page.js";

const clock = createTokyoClock();
bindHomePage(document, clock.today());
document.querySelector("#year").textContent = clock.year();
