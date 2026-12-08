async function addMusic(btn) {
    const playlistId = btn.dataset.playlistId;
    const trackKey = btn.dataset.trackKey;

    btn.disabled = true; // 중복 방지

    try {
        const response = await fetch("/plMApi-c", {
            method: "POST",
            headers: {"Content-Type": "application/json; charset=utf-8"},
            body: JSON.stringify({
                playlistId: Number(playlistId),
                trackKey: trackKey
            })
        });

        if (response.status === 401) {
            alert("로그인이 필요합니다.");
            location.href = "/login";
            return;
        }

        if (!response.ok) {
            throw new Error("노래 추가 실패 (HTTP " + response.status + ")");
        }
        btn.textContent = "추가완료✓";
    } catch (error) {
        alert(error.message);
        btn.disabled = false;
    }
}