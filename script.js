let userImage = document.getElementById("userImage");

document.getElementById("upload").addEventListener("change", function (e) {
    let file = e.target.files[0];
    userImage.src = URL.createObjectURL(file);
});

function downloadImage() {
    let canvas = document.createElement("canvas");
    let ctx = canvas.getContext("2d");

    canvas.width = 1080;
    canvas.height = 1080;

    let img1 = new Image();
    img1.src = userImage.src;

    let img2 = new Image();
    img2.src = "frame.png";

    img1.onload = () => {
        ctx.drawImage(img1, 0, 0, 1080, 1080);

        img2.onload = () => {
            ctx.drawImage(img2, 0, 0, 1080, 1080);

            let link = document.createElement("a");
            link.download = "dp.png";
            link.href = canvas.toDataURL();
            link.click();
        };
    };
}
