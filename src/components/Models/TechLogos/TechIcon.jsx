import { Float, OrbitControls } from '@react-three/drei';
import React, { useEffect } from 'react'
import { useGLTF } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

const TechIcon = ({ model }) => {
    const scene = useGLTF(model.modelPath);

    useEffect(() => {
        if(model.name === 'Interactive Developer') {
            scene.scene.traverse((child) => {
                if(child.isMesh && child.name === 'Object_5') {
                    child.material = new THREE.MeshStandardMaterial({ color: 'white' })
                }
            })
        }
        
        if(model.name === 'Java') {
            scene.scene.traverse((child) => {
                if(child.isMesh) {
                    let material = new THREE.MeshStandardMaterial({ 
                        metalness: 0.3,
                        roughness: 0.5
                    })
                    console.log("Java Mesh Name:", child.name);
                    if (child.name === 'Cube_0' || child.name === 'Plane_0' || child.name === 'Torus001_0' || child.name === 'Torus000_0') {
                    material.color.set('#7AA2C4');
                    }else {
                        material.color.set('#FF6B35')
                    }
                child.material = material;
                }
            })
        }
    }, [scene])

  return (
    <Canvas>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5,5,5]} intensity={1} />

        <Environment preset="city" />

        <OrbitControls enableZoom={false} />

        <Float speed={5.5} rotationIntensity={0.5} floatIntensity={0.9}>
            <group scale={model.scale} rotation={model.rotation}>
                <primitive object={scene.scene} />
            </group>
        </Float>
    </Canvas>
  )
}

export default TechIcon