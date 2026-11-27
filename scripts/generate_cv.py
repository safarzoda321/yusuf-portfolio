#!/usr/bin/env python3
"""Generate the three checked-in PDF resumes. Requires reportlab and pypdf.

Run from any directory: python3 scripts/generate_cv.py
Fonts are bundled under cv-fonts/ under the SIL Open Font License.
Facts are taken from the owner's supplied brief. No employment history is implied.
"""
from pathlib import Path
from html import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.pdfdoc import PDFString
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
DEST = ROOT / 'public' / 'cv'
FONTS = Path(__file__).resolve().parent / 'cv-fonts'
for weight, file in [('Regular', 'NotoSans-Regular.ttf'), ('Bold', 'NotoSans-Bold.ttf')]:
    font = TTFont('Noto-' + weight, str(FONTS / file))
    assert all(ord(char) in font.face.charWidths for char in 'ғӣқӯҳҷҒӢҚӮҲҶ')
    pdfmetrics.registerFont(font)
pdfmetrics.registerFontFamily('Noto', normal='Noto-Regular', bold='Noto-Bold')

DATA = {
    'ru': {
        'name': 'Сафарзода Юсуф',
        'place': 'Душанбе, Таджикистан  /  16 лет',
        'profile_title': 'Обо мне',
        'profile': 'Начинающий Python Backend-разработчик. Разрабатываю серверную часть веб-приложений, создаю REST API и работаю с базами данных. Постоянно изучаю новые технологии и развиваю практические навыки.',
        'projects_title': 'Учебные проекты',
        'market': 'Серверная часть маркетплейса для магазинов. Django, DRF, SQLite, Docker.',
        'quiz': 'Образовательная платформа для проведения тестирования.',
        'project_note': 'Quiz Platform: публичный репозиторий недоступен на 27.11.2026; описание предоставлено автором. Коммерческий опыт не заявлен.',
        'approach_title': 'Подход к работе',
        'approach': ['Использую ИИ для разработки, анализа, оптимизации и отладки кода.', 'Проектирую базы данных и изучаю основы деплоя приложений.', 'Стремлюсь профессионально развиваться через практику и изучение новых технологий.'],
        'skills_title': 'Технические навыки',
        'categories': ['Языки', 'Backend', 'Frontend', 'Базы данных', 'Инфраструктура', 'Инструменты'],
        'education_title': 'Образование',
        'education': 'IT-академия SoftClub',
        'languages_title': 'Языки общения',
        'languages': ['Таджикский - высокий уровень', 'Русский - высокий уровень', 'Английский - Intermediate'],
        'footer': 'Yusuf Safarzoda  /  Резюме на русском',
    },
    'en': {
        'name': 'Yusuf Safarzoda',
        'place': 'Dushanbe, Tajikistan  /  Age 16',
        'profile_title': 'Profile',
        'profile': 'Junior Python Backend Developer focused on the server side of web applications, REST APIs and databases. I keep learning new technologies and developing my practical programming skills.',
        'projects_title': 'Learning projects',
        'market': 'Backend for a marketplace for shops. Django, DRF, SQLite, Docker.',
        'quiz': 'Educational platform for conducting quizzes.',
        'project_note': 'Quiz Platform: repository publicly unavailable on 27 Nov 2026; description supplied by the author. No commercial experience is claimed.',
        'approach_title': 'How I work',
        'approach': ['Use AI to support development, analysis, optimization and debugging.', 'Design databases and learn the fundamentals of application deployment.', 'Develop professionally through hands-on practice and learning new technologies.'],
        'skills_title': 'Technical skills',
        'categories': ['Languages', 'Backend', 'Frontend', 'Databases', 'Infrastructure', 'Tools'],
        'education_title': 'Education',
        'education': 'SoftClub IT Academy',
        'languages_title': 'Spoken languages',
        'languages': ['Tajik - high proficiency', 'Russian - high proficiency', 'English - Intermediate'],
        'footer': 'Yusuf Safarzoda  /  English resume',
    },
    'tj': {
        'name': 'Сафарзода Юсуф',
        'place': 'Душанбе, Тоҷикистон  /  16 сол',
        'profile_title': 'Дар бораи ман',
        'profile': 'Таҳиягари навкори Python Backend ҳастам. Қисми серверии веб-барномаҳоро таҳия мекунам, REST API месозам ва бо пойгоҳҳои додаҳо кор мекунам. Пайваста технологияҳои навро меомӯзам ва малакаҳои амалии худро такмил медиҳам.',
        'projects_title': 'Лоиҳаҳои омӯзишӣ',
        'market': 'Қисми серверии бозори онлайн барои мағозаҳо. Django, DRF, SQLite, Docker.',
        'quiz': 'Платформаи таълимӣ барои гузаронидани санҷишҳо.',
        'project_note': 'Quiz Platform: репозиторий дар 27.11.2026 дастрас нест; тавсифро муаллиф пешниҳод кардааст. Таҷрибаи тиҷоратӣ зикр нашудааст.',
        'approach_title': 'Равиши кор',
        'approach': ['Зеҳни сунъиро барои таҳия, таҳлил, беҳсозӣ ва ислоҳи хатоҳои код истифода мебарам.', 'Пойгоҳҳои додаҳоро тарҳрезӣ мекунам ва асосҳои ҷойгиркунии барномаҳоро меомӯзам.', 'Тавассути таҷрибаи амалӣ ва омӯзиши технологияҳои нав ба рушди касбӣ кӯшиш мекунам.'],
        'skills_title': 'Малакаҳои техникӣ',
        'categories': ['Забонҳои барномасозӣ', 'Backend', 'Frontend', 'Пойгоҳҳои додаҳо', 'Инфрасохтор', 'Воситаҳо'],
        'education_title': 'Таҳсил',
        'education': 'IT-академияи SoftClub',
        'languages_title': 'Забонҳои муошират',
        'languages': ['Тоҷикӣ - сатҳи баланд', 'Русӣ - сатҳи баланд', 'Англисӣ - Intermediate'],
        'footer': 'Yusuf Safarzoda  /  Резюме ба забони тоҷикӣ',
    },
}

STACK = [
    'Python, C++',
    'Django, Django REST Framework, REST API, WebSocket',
    'HTML5, CSS3, Tailwind CSS',
    'PostgreSQL, SQL, Redis',
    'Docker, Docker Compose, Celery, Nginx, Gunicorn',
    'SSH, Termius, Git, GitHub',
]
INK = HexColor('#171627')
GRAY = HexColor('#555363')
ACCENT = HexColor('#6546CF')
PALE = HexColor('#F4F2F9')
RULE = HexColor('#DCD8E8')


def paragraph(pdf, value, x, y, width, *, size=10, leading=15, color=INK, bold=False):
    style = ParagraphStyle('text', fontName='Noto-Bold' if bold else 'Noto-Regular', fontSize=size,
                           leading=leading, textColor=color, alignment=TA_LEFT)
    block = Paragraph(value, style)
    _, height = block.wrap(width, 800)
    block.drawOn(pdf, x, y - height)
    return y - height


def heading(pdf, value, x, y, width):
    y = paragraph(pdf, escape(value), x, y, width, size=11, leading=15, bold=True)
    pdf.setStrokeColor(RULE)
    pdf.setLineWidth(0.6)
    pdf.line(x, y - 7, x + width, y - 7)
    return y - 21


def generate(lang, d):
    output = DEST / f'yusuf-safarzoda-{lang}.pdf'
    pdf = canvas.Canvas(str(output), pagesize=A4, pageCompression=1)
    pdf.setTitle(f"{d['name']} | Junior Python Backend Developer | {lang.upper()}")
    pdf.setAuthor('Yusuf Safarzoda')
    pdf.setSubject('Personal resume - Python Backend development')
    pdf.setCreator('Yusuf Safarzoda portfolio')
    pdf._doc.Catalog.Lang = PDFString({'ru': 'ru', 'en': 'en', 'tj': 'tg'}[lang])
    width, height = A4
    margin = 42
    pdf.setFillColor(ACCENT)
    pdf.rect(margin, height - 48, 35, 4, fill=1, stroke=0)
    paragraph(pdf, d['name'], margin, height - 67, width - 2 * margin, size=30, leading=37, bold=True)
    paragraph(pdf, 'Junior Python Backend Developer', margin, height - 111, width - 2 * margin,
              size=12.5, leading=17, color=ACCENT, bold=True)
    paragraph(pdf, d['place'], margin, height - 141, width - 2 * margin, size=9.5, color=GRAY)
    contact_y = height - 166
    paragraph(pdf, '<link href="mailto:safarzoda321@icloud.com" color="#555363">safarzoda321@icloud.com</link>',
              margin, contact_y, 245, size=9.5, color=GRAY)
    paragraph(pdf, '<link href="tel:+992980797979" color="#555363">+992 980 79 79 79</link>',
              345, contact_y, 208, size=9.5, color=GRAY)
    paragraph(pdf, '<link href="https://github.com/safarzoda321" color="#6546CF">github.com/safarzoda321</link>',
              margin, contact_y - 21, width - 2 * margin, size=9.5, color=ACCENT)

    top = height - 231
    left_x, left_w = margin, 285
    right_x, right_w = 367, 165
    pdf.setFillColor(PALE)
    pdf.roundRect(right_x - 17, 76, right_w + 34, top - 76 + 16, 10, fill=1, stroke=0)

    y = heading(pdf, d['profile_title'], left_x, top, left_w)
    y = paragraph(pdf, d['profile'], left_x, y, left_w) - 27
    y = heading(pdf, d['projects_title'], left_x, y, left_w)
    for name, description, repository in [
        ('Marketplace', d['market'], 'exam-marketplace-for-shops'),
        ('Quiz Platform', d['quiz'], 'exam-quiz'),
    ]:
        y = paragraph(pdf, name, left_x, y, left_w, size=11, leading=16, bold=True) - 5
        y = paragraph(pdf, description, left_x, y, left_w, size=9.8, leading=14) - 7
        url = 'https://github.com/safarzoda321/' + repository
        y = paragraph(pdf, f'<link href="{url}" color="#6546CF">GitHub / {repository}</link>',
                      left_x, y, left_w, size=8.5, leading=12, color=ACCENT) - 19
    y = paragraph(pdf, d['project_note'], left_x, y + 2, left_w, size=8.2, leading=12, color=GRAY) - 26
    y = heading(pdf, d['approach_title'], left_x, y, left_w)
    for text in d['approach']:
        pdf.setFillColor(ACCENT)
        pdf.circle(left_x + 2, y - 6, 1.8, fill=1, stroke=0)
        y = paragraph(pdf, text, left_x + 13, y, left_w - 13, size=9.4, leading=14) - 9

    right_y = heading(pdf, d['skills_title'], right_x, top, right_w)
    for label, skills in zip(d['categories'], STACK):
        right_y = paragraph(pdf, label, right_x, right_y, right_w, size=8.4, leading=12, bold=True,
                            color=ACCENT) - 3
        right_y = paragraph(pdf, skills, right_x, right_y, right_w, size=9.0, leading=13) - 12
    right_y -= 5
    right_y = heading(pdf, d['education_title'], right_x, right_y, right_w)
    right_y = paragraph(pdf, d['education'], right_x, right_y, right_w, size=9.3, leading=14) - 23
    right_y = heading(pdf, d['languages_title'], right_x, right_y, right_w)
    for text in d['languages']:
        right_y = paragraph(pdf, text, right_x, right_y, right_w, size=8.5, leading=13) - 5

    assert min(y, right_y) > 68, (lang, y, right_y)
    pdf.setStrokeColor(RULE)
    pdf.line(margin, 54, width - margin, 54)
    paragraph(pdf, d['footer'], margin, 39, width - 2 * margin, size=7.5, leading=10, color=GRAY)
    pdf.showPage()
    pdf.save()
    reader = PdfReader(output)
    assert len(reader.pages) == 1
    text = reader.pages[0].extract_text()
    for required in ['Python', 'WebSocket', 'Docker Compose', 'SoftClub', 'safarzoda321@icloud.com', '+992 980 79 79 79']:
        assert required in text, (lang, required)
    assert len(reader.pages[0]['/Annots']) == 5
    print(f'{output.name}: 1 page, {output.stat().st_size:,} bytes, all required text and 5 links verified')


if __name__ == '__main__':
    DEST.mkdir(parents=True, exist_ok=True)
    for language, content in DATA.items():
        generate(language, content)
