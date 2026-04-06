import * as THREE from 'three';
import { color, texture } from 'three/tsl';
import { Reflector } from 'three/examples/jsm/Addons.js';
import { GLTFLoader } from 'three/examples/jsm/Addons.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import * as TWEEN from 'tween';


const textureLoader = new THREE.TextureLoader;


//////////////////////////////////////////////////////////DIRECTIONARY OF WORKS//////////////////////////////////////////////////////////
const images = [
    'assets/ScanPortrait.png',
    'assets/Drissa.png',
    'assets/Luso.png',
    'assets/MilesMorales.jpg',
    'assets/CompScreens.png',
    'assets/SelfPortrait.png',
];

const titles = [
    'Learing How To Clean Scans',
    'Drissa - RELOOTED',
    'Luso - RELOOTED',
    'Miles Morales Reimagined',
    'Nomali - RELOOTED',
    'Self Portrait'
];

const artists = [
    'Londa Hlatshwayo',
    'Londa Hlatshwayo',
    'Londa Hlatshwayo',
    'Londa Hlatshwayo',
    'Londa Hlatshwayo',
    'Londa Hlatshwayo',
];
//////////////////////////////////////////////////////////DIRECTIONARY OF WORKS//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////RENDERING THE SCENE//////////////////////////////////////////////////////////
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);

//renderer.shadowMap.enabled = true;
//renderer.shadowMap.type = THREE.PCFShadowMap;
//////////////////////////////////////////////////////////RENDERING THE SCENE//////////////////////////////////////////////////////////



/////////////////////////////////////////////CONTROLS/////////////////////////////////////////////
const controls = new OrbitControls(camera, renderer.domElement)
controls.enableDamping = true;
controls.enablePan =false;
controls.minPolarAngle = 1;
controls.maxPolarAngle = 1.3;
controls.minAzimuthAngle = -.35;
controls.maxAzimuthAngle = .35;
controls.enableZoom = false;
controls.update();
/////////////////////////////////////////////CONTROLS/////////////////////////////////////////////



//////////////////////////////////////////////////////////CAMERA POSITION//////////////////////////////////////////////////////////
camera.position.z = 2;
//////////////////////////////////////////////////////////CAMERA POSITION//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////LIGHTING//////////////////////////////////////////////////////////
const ambientLight = new THREE.AmbientLight(0xFFFFFF, .2);
ambientLight.position.set(0, 0, 0);
ambientLight.castShadow = true;
scene.add(ambientLight);

const spotlight = new THREE.SpotLight(0xffffff, 100, 10, 0.65, 1);
spotlight.position.set(0, 0, 5);
spotlight.castShadow = true;
scene.add(spotlight);
//////////////////////////////////////////////////////////LIGHTING//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////REFLECTIVE SURFACE//////////////////////////////////////////////////////////
const mirrorReflection = new Reflector (new THREE.CircleGeometry(40, 64),
  {
    color: 0x606060,
    textureWidth: window.innerWidth * window.devicePixelRatio,
    textureHeight: window.innerHeight * window.devicePixelRatio,

  }
);
mirrorReflection.position.y = -1.15;
mirrorReflection.rotateX(-Math.PI/2);
scene.add(mirrorReflection);
//////////////////////////////////////////////////////////REFLECTIVE SURFACE//////////////////////////////////////////////////////////



/////////////////////////////////////////////GROUNDPLANE/////////////////////////////////////////////
//const geometry = new THREE.PlaneGeometry(10000, 10000, 100, 100);
//geometry.rotateX(-Math.PI/2);
//geometry.position.y = -1.5;
//const material = new THREE.MeshBasicMaterial({ color: 0x555555, side: THREE.DoubleSide});
//const groundMesh = new THREE.Mesh(geometry, material);
//groundMesh.castShadow = false;
//groundMesh.receiveShadow = true;
//scene.add(groundMesh);
/////////////////////////////////////////////GROUNDPLANE/////////////////////////////////////////////


//////////////////////////////////////////////////////////CREATING EMPTY OBJECTS TO PARENT THE ROTATING MESHES TO//////////////////////////////////////////////////////////
const rootObject = new THREE.Object3D();
scene.add(rootObject);

const leftArrowTexture = textureLoader.load('assets/fast-forward-left.png');
const rightArrowTexture = textureLoader.load('assets/fast-forward-right.png');

let count = 6;
for (let i = 0; i < count; i++)
{
    const texture = textureLoader.load(images[i]);

    texture.colorSpace = THREE.SRGBColorSpace;
    const emptyObject = new THREE.Object3D();
    emptyObject.rotation.y = i * (2 * Math.PI/count);
    rootObject.add(emptyObject);

    const border = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.3, 0.35), new THREE.MeshPhysicalMaterial({color: 0x808080}));
    border.position.z = -4;
    //border.roughness = .2;
    //border.iridescence = .1;
    emptyObject.add(border);

    const artwork = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2, 0.4), new THREE.MeshBasicMaterial ({map: texture}));
    artwork.position.z = -4;
    emptyObject.add(artwork);

    const leftArrow = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, 0.01), new THREE.MeshBasicMaterial({map: leftArrowTexture, transparent:true}));
    leftArrow.name = 'left';
    leftArrow.userData = i;
    leftArrow.position.set(-1.85, 0, -4);
    emptyObject.add(leftArrow);

    const rightArrow = new THREE.Mesh(new THREE.BoxGeometry(.3, .3, 0.01), new THREE.MeshBasicMaterial({map: rightArrowTexture, transparent:true}));
    rightArrow.name = 'right';
    rightArrow.userData = i;
    rightArrow.position.set(1.85, 0, -4);
    emptyObject.add(rightArrow);
}
//////////////////////////////////////////////////////////CREATING EMPTY OBJECTS TO PARENT THE ROTATING MESHES TO//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////LOAD CHARACTER//////////////////////////////////////////////////////////
const loader = new GLTFLoader();

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath( '/examples/jsm/libs/draco/' );
loader.setDRACOLoader( dracoLoader );


loader.load('assets/processGalleryCharacter.glb', (gltf) => {
    const character = gltf.scene;
    
    //Material & texture
    const loader = new THREE.TextureLoader();
    const charactertexture = loader.load( 'assets/Ch06_1001_Diffuse.png' );
    const charactershoetexture = loader.load( 'assets/Ch06_1001_Diffuse.png' );
    charactertexture.colorSpace = THREE.SRGBColorSpace;
    charactertexture.flipY =false;
    charactertexture.colorSpace = THREE.SRGBColorSpace;

    //Base material
    const characterMaterial = new THREE.MeshPhysicalMaterial({map: charactertexture});
    characterMaterial.roughness = .6;
    characterMaterial.iridescence = .05;

    const characterShoeMaterial = new THREE.MeshPhysicalMaterial({map: charactershoetexture});
    characterShoeMaterial.roughness = .6;
    characterShoeMaterial.iridescence = .05;


    character.traverse((child) => {
        if (child.isSkinnedMesh) {
            console.log(child)
            child.geometry.center();
            child.material = characterMaterial;
            child.castShadow = true;
            child.receiveShadow = true;
        }
    });

    character.rotation.y =(Math.PI)
    character.position.set (0, -1.15, -2);
    scene.add(character)});
//////////////////////////////////////////////////////////LOAD CHARACTER//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////FUNCTION ANIMATING MESH & RENDERING SCENE//////////////////////////////////////////////////////////
function animate() {
  //rootObject.rotation.y += .003;
  TWEEN.update();
  renderer.render(scene, camera);
}
//////////////////////////////////////////////////////////FUNCTION ANIMATING MESH & RENDERING SCENE//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////FUNCTION ROTATING THE GALLERY//////////////////////////////////////////////////////////
function rotateGallery(index, direction){
    const newRotationY = rootObject.rotation.y + (direction * 2 * Math.PI) / count;

    const titleElement = document.getElementById('title');
    const artistElement = document.getElementById('artist')

    new TWEEN.Tween(rootObject.rotation)
        .to({ y: newRotationY }, 1500)
        .easing(TWEEN.Easing.Quadratic.InOut)
        .start()

}



window.addEventListener('wheel', (ev) => {
  rootObject.rotation.y += ev.wheelDelta * 0.0001;
});
//////////////////////////////////////////////////////////FUNCTION ROTATING THE GALLERY//////////////////////////////////////////////////////////



//////////////////////////////////////////////////////////STOPPING THE SCENE FROM SQUASHING & STRECHING//////////////////////////////////////////////////////////
window.addEventListener('resize', () => {
    camera.aspect =  window.innerWidth/window.innerHeight ;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    mirrorReflection.getRenderTarget().setSize(window.innerWidth, window.innerHeight)
})
//////////////////////////////////////////////////////////STOPPING THE SCENE FROM SQUASHING & STRECHING//////////////////////////////////////////////////////////


window.addEventListener('click', (ev) =>{
    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2((ev.clientX/window.innerWidth) * 2 - 1, -(ev.clientY/window.innerHeight) * 2 + 1);
    raycaster.setFromCamera(mouseNDC, camera);

    const intersections = raycaster.intersectObject(rootObject, true);
      if (intersections.length > 0) {
        const clickedObject = intersections[0].object;
        const index = clickedObject.userData;

        if (clickedObject.name === 'left' || clickedObject.name === 'right') {
            const direction = clickedObject.name === 'left' ? -1 : 1;
            rotateGallery(index, direction);
    }
  }
});

