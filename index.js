const faceColor = document.getElementById('face-color');
const borderColor = document.getElementById('border-color');
const LineColor = document.getElementById('Number-lines-color');
const largeHandColor = document.getElementById('large-hands-color');
const secondHandColor = document.getElementById('second-hand-color');

function clock() {
    const now = new Date();
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext('2d');
    //setup canvas
    ctx.save();//save default state
    ctx.clearRect(0, 0, 500, 500);
    ctx.translate(250, 250);//move to center of canvas
    ctx.rotate(-Math.PI / 2);//rotate -90 degree to make 12 o'clock at top
    //set default styles
    ctx.strokeStyle = 'black';
    ctx.fillStyle = 'lightgray';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    //draw clock face
    ctx.save();
    ctx.beginPath();
    ctx.lineWidth = 14;
    ctx.strokeStyle = borderColor.value;
    ctx.fillStyle = faceColor.value;
    ctx.arc(0, 0, 142, 0, Math.PI * 2, true);
    ctx.stroke();
    ctx.fill();
    ctx.restore();
    //draw hour marks
    ctx.save();
    ctx.strokeStyle = LineColor.value;
    for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.moveTo(100, 0);
        ctx.lineTo(120, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 6);

    }
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = LineColor.value;
    ctx.lineWidth = 4;
    //draw minute lines
    for (let i = 0; i < 60; i++) {
        if (i % 5 !== 0) {
            ctx.beginPath();
            ctx.moveTo(117, 0);
            ctx.lineTo(120, 0);
            ctx.stroke();
        }
        ctx.rotate(Math.PI / 30);

    }
    ctx.restore();
    //get current time
    const hr = now.getHours() % 12;
    const min = now.getMinutes();
    const sec = now.getSeconds();
    // console.log(`${hr}:${min}:${sec}`);
    // ctx.restore();//restore default state
    //draw hour hand
    ctx.save();
    ctx.rotate(hr * (Math.PI / 6) + min * (Math.PI / 360) + sec * (Math.PI / 21600));
    ctx.strokeStyle = largeHandColor.value;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.lineTo(80, 0);
    ctx.stroke();
    ctx.restore();
    //draw minute hand
    ctx.save();
    ctx.rotate(min * (Math.PI / 30) + sec * (Math.PI / 1800));
    ctx.strokeStyle = largeHandColor.value;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.lineTo(100, 0);
    ctx.stroke();
    ctx.restore();
    //draw second hand
    ctx.save();
    ctx.rotate(sec * (Math.PI / 30));
    ctx.strokeStyle = secondHandColor.value;
    ctx.fillStyle = secondHandColor.value;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-38, 0);
    ctx.lineTo(110, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2, true);
    ctx.fillStyle = '#ff0000';
    ctx.fill();
    ctx.restore();
    ctx.restore();//restore default state
    requestAnimationFrame(clock);
}
requestAnimationFrame(clock);

document.getElementById('save-button').addEventListener('click', () => {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'clock.png';
    link.href = dataUrl;
    link.click();
});
function saveSettings() { 
    const settings = { 
        clockFaceColor: faceColor.value, 
        clockBorderColor: borderColor.value, 
        clockLineColor: LineColor.value, 
        clockLargeHandColor: largeHandColor.value,
        clockSecondHandColor: secondHandColor.value 
        }; 
        localStorage.setItem("clockSettings", JSON.stringify(settings)); 
        }

function loadSettings() { 
    const savedSettings = JSON.parse(localStorage.getItem("clockSettings")); 
    if (savedSettings) { 
        faceColor.value = savedSettings.clockFaceColor;
        borderColor.value = savedSettings.clockBorderColor; 
        LineColor.value = savedSettings.clockLineColor; 
        largeHandColor.value = savedSettings.clockLargeHandColor; 
        secondHandColor.value = savedSettings.clockSecondHandColor; }
    }
[faceColor, borderColor, LineColor, largeHandColor, secondHandColor].forEach(input => {
    input.addEventListener('change', saveSettings);
});
document.addEventListener('DOMContentLoaded', loadSettings);