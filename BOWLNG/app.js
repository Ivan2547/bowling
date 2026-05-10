const canvas = document.getElementById("renderCanvas");
const engine = new BABYLON.Engine(canvas, true);
let pins = [];
let ball
/*  1.  СЦЕНА  &  КАМЕРА */
function createScene() {
    const scene = new BABYLON.Scene(engine);
    scene.enablePhysics(new BABYLON.Vector3(0, -9.81, 0), new BABYLON.CannonJSPlugin());
    scene.clearColor = new BABYLON.Color3(0.8, 0.8, 0.8);

    const camera = new BABYLON.ArcRotateCamera(
        'camera',
        -Math.PI / 2,
        Math.PI / 4,
        24,
        new BABYLON.Vector3(0, 0, 0),
        scene);

    const light = new BABYLON.HemisphericLight("light",
        new BABYLON.Vector3(0, 2, 0),
        scene);


    scene.actionManager = new BABYLON.ActionManager(scene);
    scene.actionManager.registerAction(
        new BABYLON.ExecuteCodeAction(
            BABYLON.ActionManager.OnKeyDownTrigger,
            function (evt) {
                if (evt.sourceEvent.key === " " || evt.sourceEvent.code === "Space") {
                    if (ball && ball.physicsImpostor) {
                        ball.physicsImpostor.applyImpulse(
                            new BABYLON.Vector3(0, 0, 15),
                            ball.getAbsolutePosition())
                    }
                }
            }));

    createGround(scene);
    createPins(scene);
    ball = createBall(scene);

    return scene;
}
//где x - ширина ,y -толшина z- длина 
function createGround(scene) {
    let lane = BABYLON.MeshBuilder.CreateBox("lane",
        {
            width: 3,
            height: 0.1,
            depth: 20,
        },
        scene);
    let boxMaterial = new BABYLON.StandardMaterial("material", scene);
    lane.material = boxMaterial;

    lane.physicsImpostor = new BABYLON.PhysicsImpostor(
        lane,
        BABYLON.PhysicsImpostor.BoxImpostor,
        {
            mass: 0
        },
        scene
    );

    return lane
}

function createBall(scene) {
    let ball = new BABYLON.MeshBuilder.CreateSphere("sphere", { diametr: 1 }, scene);
    ball.position = new BABYLON.Vector3(0, 1, -7);
    let ballMaterial = new BABYLON.StandardMaterial("ballmaterial", scene);
    ball.material = ballMaterial;

    ball.physicsImpostor = new BABYLON.PhysicsImpostor(
        ball,
        BABYLON.PhysicsImpostor.SphereImpostor,
        {
            mass: 10,
            friction: 5,
        },
        scene
    );
    return ball
}

function createPins(scene) {

    let pin = BABYLON.MeshBuilder.CreateCylinder("pin", {
        diameterTop: 0.2,
        diameterBottom: 0.6,
    }, scene);
    let pinMaterial = new BABYLON.StandardMaterial("pinMaterial", scene);
    pin.physicsImpostor = new BABYLON.PhysicsImpostor(
        pin, BABYLON.PhysicsImpostor.CylinderImpostor, { mass: 0.5, restitution: 0.3 }, scene
    );

    pin.position = new BABYLON.Vector3(0, 2, 7);

    for (let row = 1; row < 3; row++) {
        for (let col = 0; col <= row; col++) {
            let newPin = pin.clone('pin' + row + '_' + col)
            newPin.position.x = (col - row / 2) * 0.8;
            newPin.position.z = 7 + row * 0.8;
            pins.push(newPin);
        }

    }

    return pin;
}

// отрисовка срвера 
const scene = createScene();

engine.runRenderLoop(() => scene.render());
window.addEventListener("resize", () => engine.resize());
