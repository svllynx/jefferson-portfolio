# Persistence of Vision — design philosophy

**Persistence of Vision** is named after the optical effect that makes cinema possible. The eye holds each frame a moment after it's gone, so still images blur into motion. The site is built on that idea: it shouldn't feel like a page about video. It should feel like the instant just before you press play.

**Space.** The canvas is OLED black, the way a dark grading suite or a theater feels before the projector starts. Everything sits inside a viewfinder: corner brackets, a REC light, and a running timecode. The typography is huge and sits low on the left, like a title card waiting for its cue. Negative space is treated as part of the cut. Sections get room to breathe because a good edit knows when to hold a shot.

**Form.** The hero canvas takes the editor's most familiar view, the timeline, and turns it into a long exposure. Clips become streaks of light moving at different depths, with bright leading edges and tails that fade. A red playhead follows the cursor, and every clip it crosses flares. The point is simple: the cut is where attention lives. The same timeline vocabulary comes back in the Process section as a real-looking NLE with V1/V2/A1/A2 tracks, which the playhead scrubs as you scroll.

**Color and material.** The palette is held to three notes on black: warm paper-white ink, tungsten amber, and REC red. Red is rationed. It marks the live, the playing and the important, and nothing else. Every surface is a machined double bezel, like a glass plate in an aluminum tray, so the work reads as hardware rather than template. A fixed film-grain layer moves underneath everything so the screen never looks perfectly digital.

**Type.** Clash Display does the heavy lifting, set tight. Instrument Serif italic is the human counter-voice, like the director's handwriting on a call sheet. JetBrains Mono is the machine voice: timecodes, slates and metadata. Text stays sparse, and the visuals carry the story.

**Motion.** Nothing snaps. Everything eases on a heavy spring curve, so elements arrive like a dolly move settling into place. Headlines rise from behind a mask, cards fade up through a blur, and the play cursor trails the pointer. Motion respects `prefers-reduced-motion`.

*The hidden reference:* the empty video slots are drawn as **camera slates** with **SMPTE color bars** along the bottom edge, the test pattern every editor has stared at a thousand times. Editors will recognize it. Everyone else will just see that it looks right.
