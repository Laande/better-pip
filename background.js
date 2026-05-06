chrome.action.onClicked.addListener((tab) => {

    if (!tab.url ||
        (!tab.url.startsWith("http://") &&
         !tab.url.startsWith("https://"))) {
        console.log("PiP not possible on this page");
        return;
    }

    chrome.scripting.executeScript({
        target: { tabId: tab.id, allFrames: true },
        func: () => {

            function getBestVideo() {
                const videos = [...document.querySelectorAll("video")];

                let bestVideo = null;
                let bestScore = 0;

                for (const video of videos) {
                    const rect = video.getBoundingClientRect();

                    const isVisible =
                        rect.top < innerHeight &&
                        rect.bottom > 0 &&
                        rect.left < innerWidth &&
                        rect.right > 0;

                    const score =
                        (isVisible ? 1000 : 0) +
                        (video.readyState >= 3 ? 500 : 0) +
                        (video.videoWidth * video.videoHeight) +
                        (video.paused ? -200 : 200);

                    if (score > bestScore) {
                        bestScore = score;
                        bestVideo = video;
                    }
                }

                return bestVideo;
            }

            const video = getBestVideo();

            if (!video) return;

            video.disablePictureInPicture = false;
            video.removeAttribute("disablePictureInPicture");

            video.requestPictureInPicture()
                .then(() => console.log("[PiP] OK"))
                .catch(err => console.log("[PiP] denied:", err));
        }
    });
});