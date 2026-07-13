Optional process loop video
===========================
Place a muted, loopable MP4 here named exactly:

    process-loop.mp4

Recommended: 1280x720 or wider, H.264, no audio track needed
(the player is muted), under ~6 MB, seamless loop.

Behavior (handled by script.js):
- If the file is present, a quiet video area appears above the
  illustrated sequence. It autoplays muted and loops — except for
  visitors with reduced-motion enabled, who get play controls
  instead of autoplay.
- If the file is absent, nothing appears: no broken player, and
  the illustrated sequence stands alone.
