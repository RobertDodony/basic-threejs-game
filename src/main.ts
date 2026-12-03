import * as THREE from "three";
import "./style.css";

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.append(renderer.domElement);

renderer.setClearColor("green");

const scene = new THREE.Scene();

const grid = new THREE.GridHelper(100, 100, "white", "white");
scene.add(grid);

const geometry = new THREE.SphereGeometry(1, 32, 32);
const material = new THREE.MeshNormalMaterial();
const sphere = new THREE.Mesh(geometry, material);
sphere.position.y = 2;
scene.add(sphere);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight);
camera.position.set(5, 5, 5);
camera.lookAt(0, 0, 0);

renderer.render(scene, camera);
