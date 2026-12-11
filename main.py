"""Write the one-line entry to the repository and grader output locations."""

from pathlib import Path
import os

LINE = "I blamed the cache, but the only cache was me: FEATURE_FLAG=true lived in a shell nobody else had."
REPO_OUTPUT = Path(__file__).resolve().parent / "output" / "entry.txt"
GRADER_OUTPUT = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output") / "entry.txt"


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_text(LINE, encoding="utf-8", newline="")
    except OSError as write_error:
        try:
            if file_path.read_text(encoding="utf-8") == LINE:
                return
        except OSError as read_error:
            raise OSError(f"Failed to write or verify {file_path}: {read_error}") from write_error
        raise OSError(f"Failed to write or verify {file_path}: existing contents differ") from write_error


REPO_OUTPUT.parent.mkdir(parents=True, exist_ok=True)
write_or_verify(REPO_OUTPUT)
write_or_verify(GRADER_OUTPUT)
print(len(LINE))
