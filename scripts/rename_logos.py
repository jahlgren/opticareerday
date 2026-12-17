
import os
import re
import json
import unicodedata
import argparse
from pathlib import Path


def safe_filename(filename):
    path = Path(filename)

    name = path.stem
    extension = path.suffix.lower()

    # Convert Nordic and accented characters to ASCII
    name = unicodedata.normalize("NFKD", name)
    name = name.encode("ascii", "ignore").decode("ascii")

    # Convert to lowercase
    name = name.lower()

    # Replace whitespace with hyphens
    name = re.sub(r"\s+", "-", name)

    # Replace unsafe characters with hyphens
    name = re.sub(r"[^a-z0-9_-]", "-", name)

    # Remove repeated hyphens
    name = re.sub(r"-+", "-", name)

    # Remove leading and trailing separators
    name = name.strip("-_")

    if not name:
        name = "file"

    # Sanitize extension
    extension = re.sub(r"[^a-z0-9.]", "", extension)

    return name + extension


def infer_company_name(filename):
    name = Path(filename).stem

    # Replace underscores with spaces
    name = name.replace("_", " ")

    # Normalize whitespace
    name = re.sub(r"\s+", " ", name).strip()

    # If the filename is already lowercase and slugified,
    # try to reconstruct a readable company name
    if name.islower():
        name = name.replace("-", " ")
        name = name.title()

    # Restore common company abbreviations
    abbreviations = {
        "ab": "Ab",
        "oy": "Oy",
        "oyj": "Oyj",
        "rf": "rf",
        "ltd": "Ltd",
        "jhl": "JHL",
        "upm": "UPM",
        "ostp": "OSTP",
        "mkm": "MKM",
        "pple": "PPLE",
        "amada": "AMADA",
        "tetrix": "TETRIX",
    }

    for original, replacement in abbreviations.items():
        name = re.sub(
            rf"\b{re.escape(original)}\b",
            replacement,
            name,
            flags=re.IGNORECASE
        )

    return name


def process_folder(folder, url_prefix="logos", dry_run=False):
    folder = Path(folder)

    if not folder.is_dir():
        raise ValueError(f"Folder does not exist: {folder}")

    files = sorted(
        (
            file for file in folder.iterdir()
            if file.is_file()
            and not file.is_symlink()
            and not file.name.startswith(".")
        ),
        key=lambda file: file.name.casefold()
    )

    company_logos = []

    # Reserve existing filenames to avoid overwriting
    used_names = {
        file.name.casefold() for file in folder.iterdir()
    }

    for file in files:
        original_name = file.name
        company_name = infer_company_name(original_name)
        new_name = safe_filename(original_name)

        # Handle filename collisions
        if new_name != original_name:
            base = Path(new_name).stem
            extension = Path(new_name).suffix
            counter = 2

            while (
                new_name.casefold() in used_names
                and new_name.casefold() != original_name.casefold()
            ):
                new_name = f"{base}-{counter}{extension}"
                counter += 1

            used_names.add(new_name.casefold())

            if not dry_run:
                file.rename(folder / new_name)

            print(f"{original_name} -> {new_name}")

        company_logos.append({
            "src": f"{url_prefix.rstrip('/')}/{new_name}",
            "name": company_name
        })

    # Sort alphabetically
    company_logos.sort(key=lambda item: item["name"].casefold())

    # Generate JavaScript
    print("\nconst companyLogos = [")

    for logo in company_logos:
        src = json.dumps(logo["src"], ensure_ascii=False)
        name = json.dumps(logo["name"], ensure_ascii=False)

        print(f"  {{ src: {src}, name: {name} }},")

    print("];")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(
        description="Rename files and generate a JavaScript logo array."
    )

    parser.add_argument(
        "folder",
        help="Path to the folder containing the logos"
    )

    parser.add_argument(
        "--prefix",
        default="logos",
        help="URL prefix (default: logos)"
    )

    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Preview changes without renaming files"
    )

    args = parser.parse_args()

    process_folder(
        args.folder,
        url_prefix=args.prefix,
        dry_run=args.dry_run
    )
