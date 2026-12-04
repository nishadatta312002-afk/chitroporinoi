AMIT & DINANTIKA - 13 DECEMBER 2026
OWNER-CONTROLLED BACKGROUND MUSIC

GUEST EXPERIENCE
Open index.html or the hosted website. Click Open invitation to start music.
Guests only see a play/pause button and the current song title. No guest upload,
edit form, admin link, or save/export control is present. All original pictures,
invitation details, and navigation have been preserved.

OPTION 1: CHANGE THE AUDIO IN THE WEBSITE SOURCE (recommended)
1. Extract this ZIP.
2. Replace assets/wedding-song.mp3 with your own MP3 (keep the same filename).
3. Open music-settings.json in a text editor. Change the title and volume (0 to 1).
   If using a different MP3 filename, also change the file path, e.g.
   /assets/my-song.mp3, and place the matching file in assets/.
4. Redeploy the complete extracted folder to Vercel. Do not upload only index.html.
   The backend reads the updated settings on deployment.

OPTION 2: CHANGE THE SONG FROM VERCEL BACKEND SETTINGS
Once this project is hosted on Vercel, open Project > Settings > Environment Variables.
Set any of the following variables for your desired deployment environment:
 WEDDING_MUSIC_URL    = https://your-host.example/song.mp3
 WEDDING_MUSIC_TITLE  = your Bengali song title
 WEDDING_MUSIC_VOLUME = 0.45
Use a direct HTTPS audio URL (or /assets/wedding-song.mp3 for the included file),
not a YouTube, Spotify, or ordinary sharing page. The recording must be shareable
and authorized for use. Redeploy after changing environment variables.
The read-only /api/music server function uses these owner-controlled variables.
There is no public editing endpoint. The song itself is delivered to guests,
so the audio is not secret or protected from being downloaded by guests.

LOCAL PREVIEW
Opening index.html directly from the extracted folder plays the included MP3.
The default display title/volume in the direct file preview are set in index.html;
backend overrides apply on a hosted Vercel deployment. For a local HTTP static
server the page tries music-settings.json when the Vercel API is unavailable.
The separately delivered standalone HTML embeds the default song for preview only.

DEFAULT MUSIC
Original synthesized instrumental arrangement of the traditional public-domain
Auld Lang Syne melody, on which Rabindranath Tagore's Purano Sei Diner Kotha is based.
No commercial recording or sung vocals are included.

HOSTING
The package includes index.html, assets, music-settings.json and api/music.js.
Deploy as a Vercel project with the complete folder as its root. A Vercel deployment
has not been performed. No login-protected admin dashboard is included or required;
only owners with source or Vercel project access can publish music changes.


ANIMATION UPDATE
The invitation now includes a cinematic opening, floating petals, illustrated hanging garlands, slow-moving alpana motifs, staggered scroll reveals, live countdown digit transitions, a scrolling progress indicator and a music equalizer. Reduced-motion preferences are respected. No new photos were generated; the original embedded images are unchanged. Existing owner-only music settings are retained.
