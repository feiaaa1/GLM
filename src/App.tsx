import React, { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import RetroCamera from "./components/RetroCamera";
import PolaroidPhoto from "./components/PolaroidPhoto";
import Snowfall from "./components/Snowfall";
import { PolaroidPhoto as PolaroidPhotoType } from "./types";
import {
	generateRandomCaption,
	generateRandomRotation,
	generateRandomPosition,
} from "./utils";

const App: React.FC = () => {
	const [photos, setPhotos] = useState<PolaroidPhotoType[]>([]);
	const [isCapturing, setIsCapturing] = useState(false);

	const handleCapture = useCallback(
		(imageData: string) => {
			if (isCapturing) return;

			setIsCapturing(true);

			try {
				// 创建新照片对象
				const newPhoto: PolaroidPhotoType = {
					id: uuidv4(),
					imageData,
					caption: generateRandomCaption(),
					timestamp: Date.now(),
					rotation: generateRandomRotation(),
					...generateRandomPosition(),
					isDeveloping: true,
				};

				// 添加到照片数组
				setPhotos((prev) => [...prev, newPhoto]);

				// 1秒后重置拍摄状态
				setTimeout(() => {
					setIsCapturing(false);
				}, 1000);
			} catch (error) {
				console.error("Photo capture failed:", error);
				setIsCapturing(false);
			}
		},
		[isCapturing]
	);

	const handleDragEnd = useCallback((id: string, x: number, y: number) => {
		setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)));
	}, []);

	return (
		<div className="relative w-full h-screen christmas-bg overflow-hidden">
			{/* 背景雪花 */}
			<Snowfall />

			{/* 主内容区域 */}
			<div className="relative z-10 flex flex-col h-full">
				{/* 标题 */}
				<div className="text-center py-8">
					<h1 className="christmas-title mb-4">Christmas Polaroid Camera</h1>
					<p className="christmas-subtitle">
						Capture magical moments and build your winter photo wall
					</p>
				</div>

				{/* 相机和照片区域 */}
				<div className="flex-1 flex">
					{/* 相机区域 - 左下角 */}
					<div className="absolute bottom-8 left-8 z-20">
						<RetroCamera onCapture={handleCapture} isCapturing={isCapturing} />
					</div>

					{/* 照片墙区域 */}
					<div className="flex-1 relative">
						{photos.map((photo) => (
							<PolaroidPhoto
								key={photo.id}
								photo={photo}
								onDragEnd={handleDragEnd}
							/>
						))}
					</div>
				</div>

				{/* 状态指示 */}
				{isCapturing && (
					<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
						<div className="christmas-status text-center">
							<div className="text-xl mb-2">Taking Photo...</div>
							<div className="text-sm opacity-90">Please hold steady</div>
						</div>
					</div>
				)}

				{/* 拍摄提示 */}
				{!isCapturing && photos.length === 0 && (
					<div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
						<div className="christmas-hint">
							<div className="text-2xl mb-3">
								Welcome to Christmas Polaroid Camera
							</div>
							<div className="text-lg opacity-90">
								Click the camera in the bottom left to take your first magical
								photo
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default App;
