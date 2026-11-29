"""Real Chromium smoke checks. Run: python -m playwright install chromium; python tests/browser-e2e.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[1]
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
        page.locator("#adv-resample").click()
        page.locator("#lang").click()
        assert page.locator("html").get_attribute("lang") == "en"
        assert page.locator("#adv-stat").locator("circle").count() == 40
        page.locator("#adv-present").click()
        assert page.locator("body").evaluate("(el) => el.classList.contains('presentation-mode')")
        page.locator("#adv-present").click()
        page.set_viewport_size({"width": 375, "height": 812})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2"), page.evaluate("({width:document.documentElement.scrollWidth, viewport:innerWidth, overflow:[...document.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+2).slice(0,12).map(e=>[e.tagName,e.id,e.className.toString()])})")
        assert not errors, errors
        browser.close()
if __name__ == "__main__":
    main()
