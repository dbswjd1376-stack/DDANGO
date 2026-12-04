async function addMusic(btn, playlistId, trackKey) {
    btn.disabled = true; //중복방지

    try {
        const response = await fetch("/plMApi-c", {
            method: "POST",
            headers: {"Content-Type": "application/json; charset=utf-8"},
            body: JSON.stringify({
                playlistId: Number(playlistId),
                trackKey: trackKey
            })
        });
        if (!response.ok) {
            throw new Error("노래 추가 실패 (HTTP " + response.status + ")");
        }
        btn.textContent = "추가완료✓";
    } catch (error) {
        alert(error.message);
        btn.disabled = false;
    }
}
