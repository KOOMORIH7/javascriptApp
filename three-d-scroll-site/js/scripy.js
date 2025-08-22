const modal = document.getElementById("modal");
const modalimg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");
const closeBtn = document.getElementById("close");
const images = document.querySelectorAll(".gallery img");

images.forEach(img => {
    img.addEventListener("click", function() {
        modal.style.display = "flex";
        setTimeout(() => {
            modal.style.opacity = "1";
            modal.querySelector(".modal-content").style.transform = "scale(1)";
        },10);
        modalimg.src = this.src;
        modalText.textContent = this.getAttribute("data-text");
    });
});

closeBtn.addEventListener("click", function() {
    modal.style.opacity = "0";
    modal.querySelector(".modal-content").style.transform = "scale(0.8)";
    setTimeout(() => {
        modal.style.display = "none";
    }, 300);
});


const slider = document.querySelector(".slider");
let rotationY = 0;
let isDragging = false;
let currentVelocity = 5; // 初速（大きいほど速い）
let isAutoRotating = true;

// 回転用アニメーション（自然に止める）
function animateRotation() {
    if (!isAutoRotating) return;
    rotationY += currentVelocity;
    slider.style.transform = `perspective(1000px) rotateX(-16deg) rotateY(${rotationY}deg)`;
    
    currentVelocity *= 0.93; // 減速（0.93 は減衰係数）

    if (Math.abs(currentVelocity) < 0.1) {
        isAutoRotating = false;
        // 初期位置に戻す（rotateY: 0deg）
        rotationY = 0;
        slider.style.transform = `perspective(1000px) rotateX(-16deg) rotateY(0deg)`;
        enableDragging();
        return;
    }
    requestAnimationFrame(animateRotation);
}

requestAnimationFrame(animateRotation);

// --- ドラッグ機能（停止後に有効） ---
function enableDragging() {
    function dragger(el, callback) {
        let startX = 0;
        el.addEventListener("mousedown", (e) => {
            isDragging = true;
            startX = e.clientX;
        });

        window.addEventListener("mousemove", (e) => {
            if (!isDragging) return;
            let dragX = e.clientX - startX;
            callback({ dragX, dragTarget: el });
            startX = e.clientX;
        });

        window.addEventListener("mouseup", () => {
            isDragging = false;
        });
    }

    // 下部のバーを追加
    const dragBar = document.createElement("div");
    dragBar.className = "drag";
    dragBar.style.cssText = "width:100%; height:50px; background:#fff; border:1px solid #666; position:absolute; bottom:0; left:0; z-index:10;";
    document.body.appendChild(dragBar);

    dragger(dragBar, function(e){
        rotationY += e.dragX * 0.3;
        slider.style.transform = `perspective(1000px) rotateX(-16deg) rotateY(${rotationY}deg)`;
        e.dragTarget.innerHTML = `X:${e.dragX}`;
    });
}



