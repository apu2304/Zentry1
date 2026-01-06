import {
    Environment, PresentationControls, useGLTF, Html, Text,
    Float, ContactShadows
} from "@react-three/drei"
import { Perf } from "r3f-perf"
import { useControls } from "leva"
import { use } from "react"
const Experience = (props) => {
    const { nodes, materials } = useGLTF("./mac-draco.glb")
    // const { positionx, positiony, positionz, rotationx, distanceFactor } = useControls("Position", {
    //     positionx: { value: 1.7, min: -10, max: 10, step: 0.01 },
    //     positiony: { value: 2.67, min: -10, max: 10, step: 0.01 },
    //     positionz: { value: -10, min: -10, max: 10, step: 0.01 },
    //     rotationx: { value: 0, min: -10, max: 10, step: 0.01 },
    //     distanceFactor: { value: 6.03, min: 0, max: 20, step: 0.01 },

    // })
    return (
        <>
            <Environment preset="city" />
            {/* <Perf position="top-left" /> */}
            <PresentationControls global
                rotation={[0.13, 0.1, 0]}
                polar={[-0.2, 0.5]} azimuth={[-1, 0.75]}
                config={{ mass: 2, tension: 400 }}
                snap
            >
                <ambientLight intensity={65} width={2.5}
                    height={1.5}
                    color={"#ff6900"}
                    rotation={[0.1, Math.PI, 0]}
                    position={[0, 0.55, -1.55]}
                />
                <rectAreaLight width={2.5} height={1.5} intensity={65}
                  position={[0, 0.55, -1.15]} rotation={[0.1, Math.PI, 0]}
                  color={"#90e0ef"}
                />
                <Float floatIntensity={0.5} rotationIntensity={0.3}>
                    <group {...props} dispose={null} scale={0.4} position-y={-0.6}>
                        <group rotation-x={-0.425} position={[0, -0.04, 0.41]}>
                            <group position={[0, 2.96, -0.13]} rotation={[Math.PI / 2, 0, 0]}>
                                <mesh material={materials.aluminium} geometry={nodes['Cube008'].geometry} />
                                <mesh material={materials['matte.001']} geometry={nodes['Cube008_1'].geometry} />
                                <mesh geometry={nodes['Cube008_2'].geometry}>
                                    {/* Drei's HTML component can "hide behind" canvas geometry */}
                                    <Html className="content" rotation-x={-Math.PI / 2} position={[0, 0.05, -0.09]} transform occlude>
                                        <div className="wrapper" >

                                            <iframe src="https://apu2304.github.io/Zentry/" />
                                        </div>
                                    </Html>
                                </mesh>
                            </group>
                        </group>
                        <mesh material={materials.keys} geometry={nodes.keyboard.geometry} position={[1.79, 0, 3.45]} />
                        <group position={[0, -0.1, 3.39]}>
                            <mesh material={materials.aluminium} geometry={nodes['Cube002'].geometry} />
                            <mesh material={materials.trackpad} geometry={nodes['Cube002_1'].geometry} />
                        </group>
                        <mesh material={materials.touchbar} geometry={nodes.touchbar.geometry} position={[0, -0.03, 1.2]} />
                    </group>
                    {/* <Text font="/bangers-v20-latin-regular.woff">
                      Hello
                    </Text> */}
                    <Text font="./bangers-v20-latin-regular.woff" 
                     fontSize={1} position={[2.5, 0.85, 0.75]}
                     rotation-y={- 1.25}
                    >
                     Zentry
                    </Text>
                </Float>
            </PresentationControls>
            <ContactShadows position-y={-2} opacity={0.4} scale={5} blur={2.4} far={4} />
        </>
    )
}

export default Experience
