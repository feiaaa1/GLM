// 生成随机标题
export const generateRandomCaption = (): string => {
	const captions = [
		"Jolly Times",
		"Winter Magic",
		"Season's Greetings",
		"Warm & Cozy",
		"Pure Joy",
		"Merry & Bright",
		"Cozy Cocoa Vibes",
		"Under the Mistletoe",
		"Holly Jolly",
		"Festive Cheer",
		"Snow Day Fun",
		"Christmas Spirit",
	];
	return captions[Math.floor(Math.random() * captions.length)];
};

// 生成随机旋转角度
export const generateRandomRotation = (): number => {
	return (Math.random() - 0.5) * 20; // ±10度
};

// 生成随机初始位置
export const generateRandomPosition = () => {
	const initialX = 100;
	const initialY = window.innerHeight - 550;
	return { x: initialX, y: initialY };
};

// 检查是否支持摄像头
export const isCameraSupported = (): boolean => {
	return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
};
