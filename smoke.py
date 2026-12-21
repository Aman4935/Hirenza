from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 375, "height": 800})
    page.goto(Path("index.html").resolve().as_uri())
    for role in range(3):
        page.select_option("select", index=role)
        page.click("button")
        page.fill("textarea", "  ")
        assert page.is_disabled("#next")
        for i in range(3):
            page.fill("textarea", f"<b>answer {i}</b>")
            page.click("#next")
        assert page.locator("article").all_text_contents() == [f"<b>answer {i}</b>" for i in range(3)]
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.click(".secondary")
        assert page.input_value("textarea") == "<b>answer 0</b>"
        for i in range(3):
            page.click("#next")
        page.click("#restart")
    browser.close()
    print("All three roles passed")
