"""Validate the generated VSIX metadata and the extension files it contains."""
import json
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parent.parent
PACKAGE = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
VSIX = Path(sys.argv[1]) if len(sys.argv) > 1 else (
    ROOT / "dist" / f"aurorasauce-vscode-{PACKAGE['version']}.vsix"
)


def fail(message: str) -> None:
    raise SystemExit(f"VSIX validation failed: {message}")


def extension_path(relative: str) -> str:
    return f"extension/{relative.removeprefix('./')}"


if not VSIX.is_file():
    fail(f"archive not found: {VSIX}")

try:
    with zipfile.ZipFile(VSIX) as archive:
        names = set(archive.namelist())
        required = {
            "extension.vsixmanifest",
            "extension/package.json",
            "extension/extension.js",
            "extension/readme.md",
            "extension/changelog.md",
            "extension/LICENSE.txt",
            "extension/assets/aurorasauce-banner.jpg",
            "extension/assets/aurorasauce-docs.jpg",
            "extension/assets/aurorasauce-flow.jpg",
        }
        if PACKAGE.get("icon"):
            required.add(f"extension/{PACKAGE['icon'].removeprefix('./')}")
        for language in PACKAGE.get("contributes", {}).get("languages", []):
            if language.get("configuration"):
                required.add(
                    f"extension/{language['configuration'].removeprefix('./')}"
                )
        for grammar in PACKAGE.get("contributes", {}).get("grammars", []):
            required.add(f"extension/{grammar['path'].removeprefix('./')}")
        for snippet in PACKAGE.get("contributes", {}).get("snippets", []):
            required.add(f"extension/{snippet['path'].removeprefix('./')}")
        missing = sorted(required - names)
        if missing:
            fail(f"missing required files: {', '.join(missing)}")

        bundled_package = json.loads(archive.read("extension/package.json"))
        if bundled_package != PACKAGE:
            fail("bundled extension/package.json differs from repository package.json")
        if bundled_package.get("version") != PACKAGE["version"]:
            fail("bundled package version does not match repository package.json")
        if bundled_package.get("dependencies"):
            fail("runtime dependencies are not expected in this extension")

        for language in PACKAGE.get("contributes", {}).get("languages", []):
            config_path = language.get("configuration")
            if config_path:
                json.loads(archive.read(extension_path(config_path)))
        for grammar in PACKAGE.get("contributes", {}).get("grammars", []):
            content = json.loads(archive.read(extension_path(grammar["path"])))
            if content.get("scopeName") != grammar.get("scopeName"):
                fail(f"grammar scope mismatch in {grammar['path']}")
        for language in PACKAGE.get("contributes", {}).get("languages", []):
            scopes = [g.get("scopeName") for g in PACKAGE.get("contributes", {}).get("grammars", [])
                      if g.get("language") == language.get("id")]
            if language.get("id") and PACKAGE.get("contributes", {}).get("grammars") and not scopes:
                fail(f"language {language['id']} has no matching grammar")

        for snippet in PACKAGE.get("contributes", {}).get("snippets", []):
            content = json.loads(archive.read(extension_path(snippet["path"])))
            prefixes = set()
            for label, entry in content.items():
                prefix = entry.get("prefix")
                if not prefix or prefix in prefixes:
                    fail(f"missing or duplicate snippet prefix in {label}")
                prefixes.add(prefix)
                if not isinstance(entry.get("body"), (str, list)) or not entry["body"]:
                    fail(f"invalid snippet body in {label}")
                if not entry.get("description"):
                    fail(f"missing snippet description in {label}")

        ns = "{http://schemas.microsoft.com/developer/vsx-schema/2011}"
        manifest = ElementTree.fromstring(archive.read("extension.vsixmanifest"))
        identity = manifest.find(f".//{ns}Identity")
        if identity is None:
            fail("VSIX manifest has no Identity element")
        expected_identity = {
            "Id": PACKAGE["name"],
            "Publisher": PACKAGE["publisher"],
            "Version": PACKAGE["version"],
        }
        for key, expected in expected_identity.items():
            if identity.get(key) != expected:
                fail(f"VSIX manifest {key} {identity.get(key)!r} != {expected!r}")
except (OSError, zipfile.BadZipFile, KeyError, json.JSONDecodeError, ElementTree.ParseError) as error:
    fail(str(error))

print(f"VSIX contents ok: {VSIX} ({len(names)} files, version {PACKAGE['version']})")
