from youtube_transcript_api import YouTubeTranscriptApi
from youtube_transcript_api._errors import TranscriptsDisabled
from urllib.parse import urlparse, parse_qs


def extract_video_id(youtube_url: str) -> str:
    parsed = urlparse(youtube_url)

    if "youtube.com" in parsed.netloc:
        qs = parse_qs(parsed.query)
        return qs.get("v", [""])[0]

    if "youtu.be" in parsed.netloc:
        return parsed.path.replace("/", "")

    return ""


def fetch_transcript_text(youtube_url: str) -> str:
    video_id = extract_video_id(youtube_url)

    if not video_id:
        raise ValueError("Invalid YouTube URL. Could not extract video id.")

    try:
        fetched_transcript = YouTubeTranscriptApi().fetch(video_id, languages=["en"])
        transcript_list = fetched_transcript.to_raw_data()

        transcript = " ".join(chunk["text"] for chunk in transcript_list)
        return transcript

    except TranscriptsDisabled:
        raise ValueError("No captions available for this video.")

    except Exception as e:
        raise ValueError(f"Transcript fetch failed: {e}")
