from playwright.sync_api import sync_playwright
import sys
from pathlib import Path

base = 'http://127.0.0.1:4201'
out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(headless=True)
    for width in [1440, 390, 798, 768, 320]:
        page = browser.new_page(viewport=dict(width=width, height=734 if width == 798 else 920),
                                reduced_motion='reduce' if width == 320 else 'no-preference')
        page.set_default_timeout(10000)
        errors, alerts = [], []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('**/api/visit', lambda r: (alerts.append(r.request.method), r.fulfill(status=204)))
        page.route('https://api.github.com/**', lambda r: r.fulfill(json=[{
            'id': 1, 'name': 'sample-portfolio', 'topics': ['react'], 'description': 'Portfolio',
            'updated_at': '2026-01-01T00:00:00Z', 'html_url': 'https://example.test/sample',
            'stargazers_count': 1, 'forks_count': 0, 'language': 'TypeScript'
        }]))
        page.goto(base, wait_until='networkidle')
        print(width, page.locator('h1').first.inner_text(), errors, flush=True)
        page.screenshot(path=out/f'home-{width}.png',full_page=True)
        assert 'Samuvel Johnson' in ' '.join(page.locator('h1').first.inner_text().split())
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        main = page.locator('main')
        assert "Who's visiting?" not in main.inner_text()
        for label in ['Recruiter', 'Client', 'Student']:
            assert main.get_by_role('button', name=label, exact=True).count() == 0
        for label in ['View resume', 'Read case studies']:
            assert main.get_by_role('button', name=label, exact=True).is_visible()
        assert main.get_by_role('link', name='Contact me').is_visible()
        assert main.locator('#projects article').count() == 3
        page.get_by_role('button', name='Read case studies').click()
        page.wait_for_url('**/#projects')
        page.wait_for_function("document.getElementById('projects').getBoundingClientRect().top < 100")
        heading = main.locator('#projects h2')
        assert 64 <= heading.bounding_box()['y'] < 240
        page.keyboard.press('Control+k')
        command = page.locator('dialog input')
        for name, result in [('services','Cybersecurity solutions'),('skills','FastAPI')]:
            command.fill(name)
            command.press('Enter')
            page.locator('dialog [role=log]').get_by_text(result, exact=False).first.wait_for()
        page.keyboard.press('Escape')
        page.locator('#stack summary').click()
        assert page.locator('#stack dl').is_visible()
        for url in page.locator('#services a').evaluate_all('links=>links.map(a=>a.href)'):
            assert page.request.get(url).ok
        page.goto(base+'/projects',wait_until='networkidle')
        assert page.locator('nav.fixed [aria-current="page"]').count() == 1
        card = page.get_by_role('heading', name='Sample Portfolio').element_handle()
        page.get_by_placeholder('Search projects...').fill('sample')
        page.wait_for_timeout(350)
        assert card.evaluate('node=>node.isConnected')
        if width == 768:
            assert page.locator('nav.fixed').get_by_role('button',name='Projects',exact=True).is_visible()
            page.get_by_label('Viewing mode').select_option('CLIENT')
        if width == 390:
            page.set_viewport_size({'width':600,'height':320})
            page.get_by_label('Open menu').click()
            page.get_by_role('button',name='Contact',exact=True).click()
            page.wait_for_url('**/contact')
            page.get_by_role('link',name='Services',exact=True).click()
            page.wait_for_url('**/#services')
            page.locator('#services').wait_for()
            page.wait_for_timeout(800)
            assert 0 <= page.locator('#services').bounding_box()['y'] < 320
        if width == 320:
            assert page.evaluate('getComputedStyle(document.documentElement).scrollBehavior') == 'auto'
        assert alerts == ['POST'], alerts
        assert not errors, errors
        page.close()
    for flag in ['globalPrivacyControl', 'doNotTrack']:
        page = browser.new_page()
        page.add_init_script("Object.defineProperty(navigator,'" + flag + "',{value:" +
                             ("true" if flag == 'globalPrivacyControl' else "'1'") + "})")
        alerts = []
        page.route('**/api/visit', lambda r: (alerts.append(True), r.fulfill(status=204)))
        page.route('https://api.github.com/**', lambda r: r.fulfill(json=[]))
        page.goto(base + '/colophon', wait_until='networkidle')
        assert not alerts
        page.close()
    browser.close()
