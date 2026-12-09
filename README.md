# A Little Love Note

A mobile-first, interactive monthsary gift built with Flask, HTML, CSS, and vanilla JavaScript. Flask renders the personalized copy from `config.py`; all presentation and interactions live in the template, stylesheet, and JavaScript. The photographs, illustrations, and song are local assets, so you can replace them without changing the app.

## Project layout

```text
romantic_monthsary/
├── .gitignore
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── templates/
│   └── index.html
└── public/
    └── static/
        ├── audio/
        │   ├── pangako.mp3
        │   └── README.txt
        ├── css/
        │   └── style.css
        ├── images/
        │   ├── kitten.svg
        │   ├── music-cover.svg
        │   ├── memory-01.jpg
        │   ├── memory-02.jpg
        │   ├── memory-03.jpg
        │   ├── memory-04.png
        │   └── sunflower.svg
        └── js/
            └── script.js
```

## Personalize the website

Edit the clearly grouped `SITE_CONFIG` dictionary in `config.py` to change:

- Girlfriend's name, your name, website title, and monthsary date.
- Song title, artist, and local file path.
- The flower and music messages, letter paragraphs, sign-off, and final message.
- Gallery image paths, captions, and alt text.

The four gallery photos are local copies from the project's `PICTURES/` folder; the originals are left unchanged there. To swap a photo, copy its replacement into `public/static/images/` and update its `image`, `alt`, and `caption` values in the gallery list in `config.py`. Use image formats supported by browsers such as JPG, PNG, or WebP.

The included song is **“Pangako” by Rey Valera**. Its MP3 is stored in `public/static/audio/pangako.mp3`, and the player uses the local file without autoplay. The song title, artist, and file path are editable in `config.py`. Replace `public/static/images/music-cover.svg` with your own cover image if desired, and update `song_cover` to match.

## Install and run locally (Windows PowerShell)

Open PowerShell in the `romantic_monthsary` folder:

```powershell
py -3 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

Then visit <http://127.0.0.1:5000>. To stop the development server, press `Ctrl+C`.

If PowerShell prevents virtual-environment activation, either allow activation for your user according to your organization's policy, or skip activation and run:

```powershell
py -3 -m pip install -r requirements.txt
py -3 app.py
```

For development with Flask's reloader, you may instead run:

```powershell
python -m flask --app app run --debug
```

## Try the interactions

1. Select **SURE!** on the welcome screen. Select **NAH** to reveal the playful **PRETTY PLEASE?** prompt and **OKAY, FINE.** button.
2. Open each of the four menu cards. Use the back-to-menu controls or the wordmark to navigate.
3. Select a gallery image to open its lightbox; close it with the × button, by clicking outside, or with Escape.
4. Open the song screen and press play. Check playback, seeking, volume, and the track duration.
5. Select **OPEN LETTER** to unfold the envelope; select **CLOSE LETTER** to close it again.
6. Use **finish with a kiss** to visit the closing screen, then use **TAKE ME BACK** to return to the menu.
7. Check the layout at a narrow phone width as well as tablet and desktop widths. The layout supports reduced-motion settings and keyboard focus.

## Publish a public link with Render

1. Push the `romantic_monthsary` project to a GitHub repository. Include `requirements.txt` and the complete `public/static/` folder so the photos and song are deployed.
2. On [Render](https://render.com/), create a **New Web Service** and connect that repository.
3. This project's Git repository is rooted at `romantic_monthsary`, so leave Render's **Root Directory** blank. If you instead put the folder inside a larger repository, set the root directory to `romantic_monthsary`.
4. Choose **Python** as the runtime and configure:
   - Build command: `pip install -r requirements.txt`
   - Start command: `gunicorn --bind 0.0.0.0:$PORT app:app`
5. Deploy. Render will provide a public `onrender.com` URL; open it on a phone to test the live site.

If `origin` is already configured, copy the HTTPS clone URL from your GitHub repository and update the local remote before pushing:

```powershell
$repoUrl = Read-Host "Paste the HTTPS clone URL copied from GitHub"
git remote set-url origin $repoUrl
git push -u origin main
```

The service needs access to every file in `public/static/`, including your photos and MP3. Confirm that you have permission to publish any personal photos or music you include. Keep private or copyrighted media out of a public repository unless you have the right to share it.

## Publish with Vercel

The project includes `vercel.json` and can be deployed as a Python Flask app. Vercel serves files in `public/` through its CDN, so keep static assets there instead of routing them through the Flask function.

1. Push the project to GitHub.
2. In Vercel, choose **Add New Project** and import the repository.
3. Set **Root Directory** to `romantic_monthsary` if that folder is nested inside a larger repository. Leave it blank if `romantic_monthsary` itself is the repository root.
4. Keep **Framework Preset** set to **Other**.
5. Add no environment variables, then select **Deploy**.
