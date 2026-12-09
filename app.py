"""Flask entry point for the personalized monthsary website."""

from pathlib import Path

from flask import Flask, render_template

from config import SITE_CONFIG

app = Flask(__name__)
app.config["DEBUG"] = False


@app.get("/")
def home():
    """Render the interactive single-page experience."""
    song_path = Path(app.static_folder) / SITE_CONFIG["song_file"]
    return render_template(
        "index.html",
        site=SITE_CONFIG,
        has_song=song_path.is_file(),
    )


if __name__ == "__main__":
    app.run(debug=True)
