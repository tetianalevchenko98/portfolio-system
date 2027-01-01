// Єдине місце, де реєструються плагіни GSAP.
// У клієнтських компонентах імпортуй gsap, ScrollTrigger і useGSAP звідси,
// а не з пакетів напряму.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
