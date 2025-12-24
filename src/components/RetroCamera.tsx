import React, { useRef, useEffect, useState } from "react";
import { Camera, CameraOff } from "lucide-react";
import { CameraProps } from "../types";
import { isCameraSupported } from "../utils";

const RetroCamera: React.FC<CameraProps> = ({ onCapture, isCapturing }) => {
	const videoRef = useRef<HTMLVideoElement>(null);
	const [stream, setStream] = useState<MediaStream | null>(null);
	const [error, setError] = useState<string>("");

	useEffect(() => {
		if (!isCameraSupported()) {
			setError("Your browser does not support camera functionality");
			return;
		}

		const initializeCamera = async () => {
			try {
				const mediaStream = await navigator.mediaDevices.getUserMedia({
					video: {
						width: 640,
						height: 640,
						facingMode: "user",
					},
				});

				setStream(mediaStream);
				if (videoRef.current) {
					videoRef.current.srcObject = mediaStream;
				}
				setError("");
			} catch (err) {
				console.error("Camera access failed:", err);
				setError("Unable to access camera, please check permission settings");
			}
		};

		initializeCamera();

		return () => {
			if (stream) {
				stream.getTracks().forEach((track) => track.stop());
			}
		};
	}, []);

	const handleCapture = async () => {
		if (!videoRef.current || isCapturing) return;

		try {
			// 创建离屏Canvas
			const canvas = document.createElement("canvas");
			const ctx = canvas.getContext("2d");

			if (!ctx) {
				throw new Error("Unable to create Canvas context");
			}

			canvas.width = 640;
			canvas.height = 640;

			// 捕获当前视频帧
			ctx.drawImage(videoRef.current, 0, 0, 640, 640);

			// 转换为Base64
			const imageData = canvas.toDataURL("image/jpeg", 0.8);

			onCapture(imageData);
		} catch (err) {
			console.error("Photo capture failed:", err);
			setError("Photo capture failed, please try again");
		}
	};

	if (error) {
		return (
			<div className="flex flex-col items-center justify-center p-8 error-message">
				<CameraOff className="w-16 h-16 text-red-500 mb-4" />
				<p className="text-red-700 text-center font-semibold">{error}</p>
				<p className="text-red-600 text-sm mt-2 text-center">
					Please ensure camera permissions are granted and refresh the page to
					try again
				</p>
			</div>
		);
	}

	return (
		<div className="relative retro-camera p-8 rounded-2xl">
			{/* 相机机身 */}
			<div className="relative">
				{/* 取景器 */}
				<div className="camera-lens w-48 h-48 rounded-full mb-6 mx-auto border-4 border-gray-700 overflow-hidden">
					<video
						ref={videoRef}
						autoPlay
						playsInline
						muted
						className="w-full h-full object-cover"
					/>
				</div>

				{/* 闪光灯 */}
				<div className="camera-flash w-8 h-8 absolute top-4 right-4" />

				{/* 拍摄按钮 */}
				<div className="flex justify-center mt-6">
					<button
						onClick={handleCapture}
						disabled={isCapturing || !stream}
						className={`capture-button w-16 h-16 flex items-center justify-center ${
							isCapturing || !stream
								? "opacity-50 cursor-not-allowed"
								: "hover:scale-105 active:scale-95"
						}`}
					>
						<Camera className="w-8 h-8 text-white" />
					</button>
				</div>

				{/* 出片槽 */}
				<div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-2 bg-gray-800 rounded-full" />
			</div>

			{/* 状态指示 */}
			<div className="absolute -top-2 -right-2">
				{stream && !error && (
					<div className="w-4 h-4 bg-green-500 rounded-full animate-pulse" />
				)}
			</div>
		</div>
	);
};

export default RetroCamera;
