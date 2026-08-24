//your JS code here. If required.

const buttons = document.querySelectorAll(".btn");
const stopBtn = document.querySelector(".stop");

let audio;

buttons.forEach((button)=>{
	button.addEventListener("click"()=>{
		if(audio){
			audio.pause();
			audio.currentTime = 0;
		}
		const soundName = button.dataset.sound

		audio = new Audio(`sounds/${soundName}.mp3`);

		audio.play()
	});
});

stopBtn.addEventListener("click"()=>{
	if(audio){
		audio.pause();
		audio.currentTime = 0;
}
})