import * as THREE from "three";
import "./style.css";

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.append(renderer.domElement);

renderer.setClearColor("skyblue");
renderer.clear();
