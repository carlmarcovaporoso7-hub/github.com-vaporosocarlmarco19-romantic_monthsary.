"""Flask entry point for the personalized monthsary website."""

from flask import Flask, render_template

from config import SITE_CONFIG

app = Flask(__name__, static_folder="public/static", static_url_path="/static")
app.config["DEBUG"] = False


@app.get("/")
def home():
    """Render the interactive single-page experience."""
    return render_template(
        "index.html",
        site=SITE_CONFIG,
    )


if __name__ == "__main__":
    app.run(debug=True)
