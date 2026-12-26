# Qian Sen · 钱森

The [English homepage](https://qiansen0809-droid.github.io/qiansen0809-droid/) and
[中文主页](https://qiansen0809-droid.github.io/qiansen0809-droid/?lang=zh)
share a single static page. GitHub Pages serves the `docs/` directory of `main`.

## Editing

- Keep the GitHub profile in `README.md` and `README.en.md` identical. The Chinese edition is in `README.zh-CN.md`.
- Update the two language versions in `docs/index.html` together. Existing links use `#about`, `#research`, `#projects`, `#journey`, `#education` and `#contact`.
- The GitHub banner is `assets/header.svg`. The website uses `docs/assets/river.svg` and the original `docs/assets/portrait.jpg`. Both the website and the profile use `cache.svg`, `serving.svg` and `votes.svg` from `docs/assets/`.
- The default language is English. The language button updates the URL for sharing. The theme button saves the display preference in the current browser.

## Preview

Open `docs/index.html` directly or run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` and visit [the local page](http://127.0.0.1:8000/). The site uses system fonts and local assets. No build step is required.

## 中文维护说明

修改个人资料时，同步更新三份 README 和 `docs/index.html` 中的中英文内容。页面默认显示英文，分享中文页面时在网址后加 `?lang=zh`。点击照片可以查看原图。新增研究项目时，可将标题链接到公开仓库，把正文下方的链接指向具体代码、配置或案例。
