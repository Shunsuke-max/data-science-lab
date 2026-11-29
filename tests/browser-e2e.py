"""Real Chromium smoke checks. Run: python -m playwright install chromium; python tests/browser-e2e.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
SHOTS = ROOT / "visual-review"
def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(viewport={"width": 1280, "height": 900})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto((ROOT / "index.html").as_uri())
        assert not errors, errors
        assert page.locator("#mse").inner_text() == "2.750"
        page.locator("#optimal").click()
        assert page.locator("#mse").inner_text() == "0.560"
        assert page.locator("#ed-mse").inner_text() == "0.560"
        assert page.locator("#ed-sse").inner_text() == "2.800"
        assert page.locator("#ed-residual").inner_text() == "-1.40"
        assert page.locator("#ed-measure-plot polyline").count() == 3
        page.locator("#ex-space-eq").evaluate("(el) => el.closest('details').open = true")
        assert "(1.20, 0.80)" in page.locator("#ex-space-eq").text_content(), (page.locator("#ex-space-eq").text_content(), errors)
        assert not errors, errors
        page.locator("#ex-lad").click()
        assert page.locator("#mse").inner_text() == "0.575"
        page.locator("#ex-metric").select_option("mae")
        assert "0.500" in page.locator("#ex-metric-value").inner_text()
        page.locator("#ex-a-number").fill("1.1")
        page.locator("#ex-a-number").press("Tab")
        assert "1.100" == page.locator("#av").inner_text()
        handle = page.locator('#scatter [data-drag-param="b"]')
        handle.scroll_into_view_if_needed()
        box = handle.bounding_box()
        old_b = page.locator("#bv").inner_text()
        page.mouse.move(box["x"] + box["width"]/2, box["y"] + box["height"]/2)
        page.mouse.down()
        page.mouse.move(box["x"] + box["width"]/2, box["y"] + box["height"]/2 - 15, steps=5)
        page.mouse.up()
        assert page.locator("#bv").inner_text() != old_b
        page.locator("#adv-resample").click()
        page.locator("#lang").click()
        assert page.locator("html").get_attribute("lang") == "en"
        assert page.locator("#adv-stat").locator("circle").count() == 40
        assert "95% CI" in page.locator("#sl-ci-note").inner_text()
        assert "95% PI" in page.locator("#sl-ci-note").inner_text()
        page.locator("#sl-resample").click()
        before = page.locator("#sl-general-note").inner_text()
        page.locator("#sl-degree").fill("8")
        assert page.locator("#sl-general-note").inner_text() != before
        page.locator("#sl-curved").check()
        page.locator("#sl-hetero").check()
        page.locator("#sl-rho").fill("0.999")
        assert "β₁" in page.locator("#sl-collinear-note").inner_text()
        page.locator("#sl-play").click()
        page.locator("#sl-pause").click()
        assert page.locator("#sl-play").get_attribute("aria-pressed") == "false"
        page.locator("#adv-present").click()
        assert page.locator("body").evaluate("(el) => el.classList.contains('presentation-mode')")
        page.locator("#adv-present").click()
        page.set_viewport_size({"width": 375, "height": 812})
        SHOTS.mkdir(exist_ok=True)
        page.screenshot(path=str(SHOTS / "mobile-smoke.png"))
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), page.evaluate("({width:document.documentElement.scrollWidth, viewport:innerWidth, overflow:[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,12).map(e=>[e.tagName,e.id,e.className.toString()])})")
        assert not errors, errors
        # Screenshots are review evidence, not a claim of human visual approval.
        SHOTS.mkdir(exist_ok=True)
        page.locator("#lang").click()
        page.locator("#reset").click()
        page.set_viewport_size({"width": 1280, "height": 900})
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=str(SHOTS / "01-desktop-intro.png"))
        for id in ("move-line", "measure", "inference", "generalization"):
            page.locator("#" + id).screenshot(path=str(SHOTS / ("desktop-" + id + ".png")))
        for width in (320, 375, 768):
            page.set_viewport_size({"width": width, "height": 900})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), (width, page.evaluate("document.documentElement.scrollWidth"))
        page.set_viewport_size({"width": 375, "height": 812})
        page.locator("#residual-table").screenshot(path=str(SHOTS / "mobile-residual.png"))
        page.locator("#inference").screenshot(path=str(SHOTS / "mobile-inference.png"))
        # Validate labels and all links to lesson sections.
        assert page.evaluate("""[...document.querySelectorAll('input,select')].every(el => el.labels.length > 0 || el.hasAttribute('aria-label'))""")
        assert page.evaluate("""[...document.querySelectorAll('a[href^="#"]')].every(a => document.getElementById(a.hash.slice(1)))""")
        assert not errors, errors

        # New standalone learning studio. Reuse a clean context to avoid language state.
        studio = browser.new_page(viewport={"width": 1280, "height": 900})
        studio.on("pageerror", lambda e: errors.append(str(e)))
        studio.goto((ROOT / "studio.html").as_uri())
        assert studio.locator("#st-eq").inner_text().endswith("3.10")
        studio.locator("#st-best").click()
        assert studio.locator("#st-metrics").inner_text().startswith("MSE\n0.560")
        studio.locator('input[name="st-q0"][value="1"]').check()
        studio.locator("#st-check0").click()
        assert "正解" in studio.locator("#st-feedback0").inner_text()
        studio.locator("#st-r").fill("-2")
        assert "0.00" in studio.locator("#st-error-values").inner_text()
        assert studio.locator("#st-error-values").inner_text().endswith("4.00")
        studio.locator("#st-mode-deep").click()
        assert studio.locator("#st-derive").is_visible()
        assert not studio.locator("#st-prediction").is_visible()
        studio.locator('[data-step="3"]').click()
        assert "1.20" in studio.locator("#st-derive-copy").inner_text()
        studio.locator("#st-penalty").select_option("lasso")
        studio.locator("#st-lambda").fill("8")
        assert "0.000" in studio.locator("#st-reg-values").inner_text()
        assert "1.002117" in studio.locator("#st-real-values").inner_text()
        studio.locator("#studio-lang").click()
        assert studio.locator("html").get_attribute("lang") == "en"
        studio.locator("#st-mode-all").click()
        assert "Correct" in studio.locator("#st-feedback0").inner_text()
        studio.locator("#st-teach").scroll_into_view_if_needed()
        assert "1 / 5" in studio.locator("#st-progress").inner_text()
        studio.locator("#st-prediction").screenshot(path=str(SHOTS / "studio-desktop-prediction.png"))
        for width in (320, 375, 768):
            studio.set_viewport_size({"width": width, "height": 900})
            assert studio.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), width
        studio.locator("#st-prediction").screenshot(path=str(SHOTS / "studio-mobile-prediction.png"))
        assert studio.evaluate("[...document.querySelectorAll('input,select,textarea')].every(el => el.labels.length > 0 || el.hasAttribute('aria-label'))")
        assert not errors, errors
        browser.close()
if __name__ == "__main__":
    main()
