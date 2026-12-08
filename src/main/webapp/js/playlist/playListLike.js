async function togglePlaylistLike(btn, playlistId) {
    btn.disabled = true; // 연타 방지

    try {
        const response = await fetch("/plLikeApi-c", {
            method: "POST",
            headers: { "Content-Type": "application/json; charset=utf-8" },
            body: JSON.stringify({
                playlistId: Number(playlistId)
            })
        });

        if (response.status === 401) {
            alert("로그인이 필요합니다.");
            location.href = "/login";
            return;
        }

        if (!response.ok) {
            throw new Error("좋아요 처리 실패 (HTTP " + response.status + ")");
        }

        const data = await response.json();
        btn.textContent = (data.liked ? "♥ 좋아요 " : "♡ 좋아요 ") + data.likeCount;
        btn.classList.toggle("is-liked", Boolean(data.liked));
    } catch (error) {
        alert(error.message);
    } finally {
        btn.disabled = false; // 토글 버튼이므로 요청 후 다시 클릭 가능하게 해제
    }
}
