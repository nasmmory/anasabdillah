document.addEventListener('DOMContentLoaded', function () {
    console.log("Portofolio Anas Abdillah - Siap dijalankan.");

    const expCards = document.querySelectorAll('.card-exp');
    expCards.forEach(card => {
        card.addEventListener('click', function () {
            const title = this.getAttribute('data-title');
            if (title) {
                alert(`Pengalaman: ${title}`);
            }
        });
    });

    const projectCards = document.querySelectorAll('.card-project');
    projectCards.forEach(card => {
        card.addEventListener('click', function (e) {
            e.preventDefault();
            const videoId = this.getAttribute('data-video-id');

            if (videoId) {
                window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
            } else {
                alert("Video ID tidak ditemukan!");
            }
        });
    });
});