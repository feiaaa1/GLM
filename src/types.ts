export interface PolaroidPhoto {
	id: string; // UUID
	imageData: string; // Base64图片
	caption: string; // 随机标题
	timestamp: number; // Date.now()
	rotation: number; // (Math.random() - 0.5) * 20
	x: number; // 屏幕X坐标
	y: number; // 屏幕Y坐标
	isDeveloping: boolean; // 显影状态
}

export interface CameraProps {
	onCapture: (imageData: string) => void;
	isCapturing: boolean;
}

export interface PhotoProps {
	photo: PolaroidPhoto;
	onDragEnd: (id: string, x: number, y: number) => void;
}

export interface SnowflakeProps {
	delay: number;
	duration: number;
	left: number;
	size: number;
}
