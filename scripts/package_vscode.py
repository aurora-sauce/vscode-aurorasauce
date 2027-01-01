"""📦 VS Code 拡張を VSIX に固める（オフライン用フォールバック、依存パッケージなし）。

Marketplace 公開用の正式パッケージには `npm run package`（`@vscode/vsce`）を使ってください。
"""

import json
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXTENSION = ROOT

# 📌 VSIX に入れるファイル（拡張フォルダからの相対パス）
FILES = (
    "package.json",
    "extension.js",
    "language-configuration.json",
    "syntaxes/aurorasauce.tmLanguage.json",
    "snippets/aurorasauce.json",
    "README.md",
    "CHANGELOG.md",
    "images/icon.png",
    "assets/aurorasauce-banner.jpg",
    "assets/aurorasauce-docs.jpg",
    "assets/aurorasauce-flow.jpg",
)


def package(output: Path) -> Path:
    """📦 拡張フォルダを VSIX（zip）として書き出す。"""
    manifest = json.loads((EXTENSION / "package.json").read_text("utf-8"))
    tags = ",".join(manifest.get("keywords", []))
    categories = ",".join(manifest.get("categories", []))
    content_types = (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/'
        'content-types">'
        '<Default Extension="json" ContentType="application/json"/>'
        '<Default Extension="js" ContentType="application/javascript"/>'
        '<Default Extension="md" ContentType="text/markdown"/>'
        '<Default Extension="png" ContentType="image/png"/>'
        '<Default Extension="jpg" ContentType="image/jpeg"/>'
        '<Default Extension="vsixmanifest" ContentType="text/xml"/>'
        "</Types>"
    )
    vsix_manifest = (
        '<?xml version="1.0" encoding="utf-8"?>'
        '<PackageManifest Version="2.0.0" '
        'xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">'
        "<Metadata>"
        f'<Identity Language="en-US" Id="{manifest["name"]}" '
        f'Version="{manifest["version"]}" '
        f'Publisher="{manifest["publisher"]}"/>'
        f"<DisplayName>{manifest['displayName']}</DisplayName>"
        f"<Description>{manifest['description']}</Description>"
        f"<Tags>{tags}</Tags>"
        f"<Categories>{categories}</Categories>"
        "<GalleryFlags>Public</GalleryFlags>"
        "<Properties>"
        '<Property Id="Microsoft.VisualStudio.Code.Engine" '
        f'Value="{manifest["engines"]["vscode"]}"/>'
        "</Properties>"
        "<Icon>extension/images/icon.png</Icon>"
        "</Metadata><Installation>"
        '<InstallationTarget Id="Microsoft.VisualStudio.Code"/>'
        "</Installation><Dependencies/>"
        '<Assets><Asset Type="Microsoft.VisualStudio.Code.Manifest" '
        'Path="extension/package.json" Addressable="true"/>'
        '<Asset Type="Microsoft.VisualStudio.Services.Content.Details" '
        'Path="extension/README.md" Addressable="true"/>'
        '<Asset Type="Microsoft.VisualStudio.Services.Content.Changelog" '
        'Path="extension/CHANGELOG.md" Addressable="true"/>'
        '<Asset Type="Microsoft.VisualStudio.Services.Icons.Default" '
        'Path="extension/images/icon.png" Addressable="true"/></Assets>'
        "</PackageManifest>"
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("[Content_Types].xml", content_types)
        archive.writestr("extension.vsixmanifest", vsix_manifest)
        for name in FILES:
            archive.write(EXTENSION / name, f"extension/{name}")
        archive.write(ROOT / "LICENSE", "extension/LICENSE.txt")
    return output


if __name__ == "__main__":
    import sys

    version = json.loads((EXTENSION / "package.json").read_text("utf-8"))["version"]
    target = (
        Path(sys.argv[1])
        if len(sys.argv) > 1
        else ROOT / "dist" / f"aurorasauce-vscode-{version}.vsix"
    )
    print(package(target))
