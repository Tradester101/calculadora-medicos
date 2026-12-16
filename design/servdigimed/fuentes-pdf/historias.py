import sys
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.colors import HexColor, white, black
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle

OUT, FONTS, IMG = sys.argv[1], sys.argv[2], sys.argv[3]
for n, f in [("R", "Regular"), ("M", "Medium"), ("SB", "SemiBold"), ("B", "Bold"), ("XB", "ExtraBold")]:
    pdfmetrics.registerFont(TTFont(n, f"{FONTS}/Inter-{f}.ttf"))
addMapping("R", 0, 0, "R"); addMapping("R", 1, 0, "B"); addMapping("R", 0, 1, "R"); addMapping("R", 1, 1, "B")

NAVY = HexColor("#0E1729"); NAVY2 = HexColor("#16233F"); GOLD = HexColor("#C9A227"); GOLD2 = HexColor("#E5C96A")
INK = HexColor("#0A0A0A"); MUT = HexColor("#5A6578"); BG = HexColor("#FAF8F3"); LINE = HexColor("#E6E2D8")
KICK = HexColor("#9A7B12"); SOFT = HexColor("#C5D0E2"); CREAM = HexColor("#FFFBEA"); GRAY = HexColor("#D9DEE6"); LG = HexColor("#EEF1F5")
W, H = landscape(A4)
c = canvas.Canvas(OUT, pagesize=(W, H))
c.setTitle("Historias médicas digitales – Propuesta")
c.setAuthor("ServDigiMed")
c.setSubject("Historias, informes, reposos y récipes en tu web o app")

def P(txt, x, y_top, w, size=11, font="R", color=INK, lead=None, align=0):
    st = ParagraphStyle("p", fontName=font, fontSize=size, leading=lead or size * 1.45, textColor=color, alignment=align)
    p = Paragraph(txt, st); _, h = p.wrap(w, 1000); p.drawOn(c, x, y_top - h); return h

def T(txt, x, y, size, font="R", color=INK, cs=0, anchor="l"):
    c.setFillColor(color); c.setFont(font, size)
    if anchor == "c": c.drawCentredString(x, y, txt, charSpace=cs)
    elif anchor == "r": c.drawRightString(x, y, txt, charSpace=cs)
    else: c.drawString(x, y, txt, charSpace=cs)

def rr(x, y, w, h, r, fill=None, stroke=None, lw=1):
    c.setLineWidth(lw)
    if fill is not None: c.setFillColor(fill)
    if stroke is not None: c.setStrokeColor(stroke)
    c.roundRect(x, y, w, h, r, stroke=1 if stroke is not None else 0, fill=1 if fill is not None else 0)

def bar(x, y, w, h=4, col=GRAY): rr(x, y, w, h, h / 2, fill=col)

def kicker(x, y, txt, col=KICK): T(txt.upper(), x, y, 7.5, "B", col, cs=1.3)

def title(x, y, txt, size=24, col=NAVY): T(txt, x, y, size, "XB", col)

def footer(n, note=None):
    T("Propuesta · Historias médicas digitales", 40, 22, 7, "R", MUT)
    if note: T(note, W / 2, 22, 7, "R", MUT, anchor="c")
    T(str(n), W - 40, 22, 7, "R", MUT, anchor="r")

def dot(x, y, col=GOLD):
    c.setStrokeColor(col); c.setLineWidth(1.6); c.setFillColor(white); c.circle(x, y, 4, stroke=1, fill=1)
    c.setFillColor(col); c.circle(x, y, 1.6, stroke=0, fill=1)

def bullets(items, x, y, w, size=10.5, gap=9):
    for it in items:
        dot(x + 4, y - 6)
        h = P(it, x + 16, y, w - 16, size, "R", INK)
        y -= h + gap
    return y

def badge(x, y, txt, fill=GOLD, col=INK, size=6.5):
    w = pdfmetrics.stringWidth(txt, "B", size) + size * 0.9 + 10
    rr(x, y, w, size + 7, (size + 7) / 2, fill=fill)
    T(txt, x + 5, y + 3.6, size, "B", col, cs=0.6); return w

def pulse_icon(cx, cy, r, col=GOLD2):
    c.setStrokeColor(col); c.setLineWidth(r * 0.12); c.circle(cx, cy, r, stroke=1, fill=0)
    p = c.beginPath(); s = r / 10
    p.moveTo(cx - 10 * s, cy); p.lineTo(cx - 4 * s, cy); p.lineTo(cx - 2 * s, cy + 5 * s); p.lineTo(cx + 1 * s, cy - 6 * s)
    p.lineTo(cx + 3.5 * s, cy + 2 * s); p.lineTo(cx + 5 * s, cy); p.lineTo(cx + 10 * s, cy)
    c.setLineJoin(1); c.setLineCap(1); c.drawPath(p, stroke=1, fill=0)

# ---------- icons ----------
def ico_doc(cx, cy, s, col=GOLD2):
    c.setStrokeColor(col); c.setLineWidth(1.4); c.setLineJoin(1)
    p = c.beginPath(); p.moveTo(cx - 5 * s, cy - 7 * s); p.lineTo(cx - 5 * s, cy + 7 * s); p.lineTo(cx + 2 * s, cy + 7 * s)
    p.lineTo(cx + 5 * s, cy + 4 * s); p.lineTo(cx + 5 * s, cy - 7 * s); p.close(); c.drawPath(p, stroke=1, fill=0)
    for i in range(3): c.line(cx - 3 * s, cy + (2 - i * 3) * s, cx + 3 * s, cy + (2 - i * 3) * s)

def ico_person(cx, cy, s, col=GOLD2):
    c.setStrokeColor(col); c.setLineWidth(1.4); c.circle(cx, cy + 3 * s, 3 * s, stroke=1, fill=0)
    p = c.beginPath(); p.arc(cx - 6 * s, cy - 8 * s, cx + 6 * s, cy + 2 * s, 0, 180); c.drawPath(p, stroke=1, fill=0)

def ico_cal(cx, cy, s, col=GOLD2):
    c.setStrokeColor(col); c.setLineWidth(1.4); c.roundRect(cx - 6 * s, cy - 6 * s, 12 * s, 11 * s, 2 * s, stroke=1, fill=0)
    c.line(cx - 6 * s, cy + 1.5 * s, cx + 6 * s, cy + 1.5 * s); c.line(cx - 3 * s, cy + 5 * s, cx - 3 * s, cy + 7 * s); c.line(cx + 3 * s, cy + 5 * s, cx + 3 * s, cy + 7 * s)

def ico_rx(cx, cy, s, col=GOLD2):
    T("Rp", cx - 6 * s, cy - 4 * s, 11 * s, "XB", col)

def icobox(x, y, fn, size=28):
    rr(x, y, size, size, 8, fill=NAVY); fn(x + size / 2, y + size / 2, size / 28)

# ---------- mockup pieces ----------
DOC = "Dra. Carla Ejemplo"; SPEC = "Medicina interna"
PATS = [("LE", "Luis Ejemplo Pérez", "45 años · última consulta 12 dic"), ("AM", "Ana Muestra Ruiz", "32 años · última consulta 10 dic"),
        ("CP", "Carlos Prueba Mora", "61 años · última consulta 7 dic"), ("MD", "María Demo López", "28 años · última consulta 2 dic"),
        ("JE", "José Ejemplo Silva", "54 años · última consulta 28 nov")]

def browser(x, y, w, h, url):
    c.setFillColor(HexColor("#000000")); c.setFillAlpha(0.06); c.roundRect(x + 3, y - 5, w, h, 10, stroke=0, fill=1); c.setFillAlpha(1)
    rr(x, y, w, h, 10, fill=white, stroke=LINE)
    c.setFillColor(LG); c.rect(x + 1, y + h - 22, w - 2, 12, stroke=0, fill=1); rr(x + 1, y + h - 22, w - 2, 21, 9, fill=LG)
    for i, col in enumerate(["#F06A6A", "#F2C14E", "#5CC07A"]):
        c.setFillColor(HexColor(col)); c.circle(x + 12 + i * 10, y + h - 11.5, 3, stroke=0, fill=1)
    rr(x + 48, y + h - 17, w * 0.45, 11, 5.5, fill=white)
    T("🔒" if False else "", x + 54, y + h - 14, 6)
    T(url, x + 56, y + h - 14.2, 6.5, "M", MUT)
    return y + h - 22

def phone(x, y, w, h):
    c.setFillColor(HexColor("#000000")); c.setFillAlpha(0.18); c.roundRect(x + 3, y - 6, w, h, 18, stroke=0, fill=1); c.setFillAlpha(1)
    rr(x, y, w, h, 18, fill=INK)
    rr(x + 5, y + 5, w - 10, h - 10, 14, fill=white)
    rr(x + w / 2 - 16, y + h - 13, 32, 6, 3, fill=INK)
    return (x + 5, y + 5, w - 10, h - 10)

def app_header(x, y_top, w, txt, sub=None):
    c.saveState(); p = c.beginPath(); p.roundRect(x, y_top - 44, w, 44, 0); c.clipPath(p, stroke=0, fill=0)
    c.setFillColor(NAVY); c.rect(x, y_top - 44, w, 44, stroke=0, fill=1); c.restoreState()
    T(txt, x + 10, y_top - 30, 10, "B", white)
    if sub: T(sub, x + 10, y_top - 40, 6, "R", SOFT)
    return y_top - 44

def avatar(cx, cy, r, ini, fill=NAVY2, col=GOLD2):
    c.setFillColor(fill); c.circle(cx, cy, r, stroke=0, fill=1); T(ini, cx, cy - r * 0.35, r * 0.9, "B", col, anchor="c")

def paper(x, y, w, h, kind):
    c.setFillColor(HexColor("#000000")); c.setFillAlpha(0.08); c.rect(x + 3, y - 4, w, h, stroke=0, fill=1); c.setFillAlpha(1)
    c.setFillColor(white); c.setStrokeColor(LINE); c.setLineWidth(0.8); c.rect(x, y, w, h, stroke=1, fill=1)
    top = y + h - 14
    pulse_icon(x + 22, top - 10, 9, GOLD)
    T(DOC, x + 37, top - 7, 7.5, "B", NAVY); T(SPEC + " · Registro 00000", x + 37, top - 16, 5.5, "R", MUT)
    T("Consultorio de ejemplo · Barrio Demo", x + 37, top - 23, 5.5, "R", MUT)
    c.setStrokeColor(GOLD); c.setLineWidth(1.2); c.line(x + 12, top - 32, x + w - 12, top - 32)
    names = {"inf": "INFORME MÉDICO", "rep": "REPOSO MÉDICO", "rx": "RÉCIPE"}
    T(names[kind], x + w / 2, top - 50, 9, "XB", NAVY, cs=1, anchor="c")
    yy = top - 66
    T("Paciente: Luis Ejemplo Pérez", x + 14, yy, 6.5, "SB", INK); T("Fecha: 12/12/2026", x + w - 14, yy, 6.5, "R", MUT, anchor="r")
    yy -= 9; T("C.I.: V-00.000.000 (ejemplo)", x + 14, yy, 6, "R", MUT); yy -= 14
    if kind == "inf":
        for lab, lines in [("Motivo de consulta", [0.8, 0.55]), ("Hallazgos", [0.9, 0.85, 0.6]), ("Diagnóstico", [0.7]), ("Plan", [0.9, 0.75, 0.4])]:
            T(lab, x + 14, yy, 6.3, "B", NAVY); yy -= 7
            for fr in lines: bar(x + 14, yy, (w - 28) * fr, 3.2); yy -= 7
            yy -= 4
    elif kind == "rep":
        P("Se indica <b>reposo médico por 3 (tres) días</b>, desde el 12/12/2026 hasta el 14/12/2026, por motivo de salud.", x + 14, yy + 6, w - 28, 6.8, "R", INK, 10)
        yy -= 36
        T("Indicaciones", x + 14, yy, 6.3, "B", NAVY); yy -= 7
        for fr in [0.9, 0.7, 0.8]: bar(x + 14, yy, (w - 28) * fr, 3.2); yy -= 7
        yy -= 6
        rr(x + 14, yy - 16, w - 28, 20, 4, fill=CREAM, stroke=GOLD2, lw=0.6)
        T("Reincorporación: 15/12/2026", x + 20, yy - 9, 6.3, "SB", INK)
    else:
        T("Rp.", x + 14, yy, 9, "XB", NAVY); yy -= 12
        meds = [("1. Medicamento de ejemplo A 500 mg", "Tomar 1 tableta cada 8 horas por 5 días"), ("2. Medicamento de ejemplo B 10 mg", "Tomar 1 tableta en la noche por 30 días")]
        for m, i in meds:
            T(m, x + 14, yy, 6.5, "SB", INK); yy -= 8; T(i, x + 20, yy, 6, "R", MUT); yy -= 12
        T("Indicaciones", x + 14, yy, 6.3, "B", NAVY); yy -= 7
        for fr in [0.85, 0.6]: bar(x + 14, yy, (w - 28) * fr, 3.2); yy -= 7
    c.setStrokeColor(INK); c.setLineWidth(0.6); c.line(x + w - 90, y + 30, x + w - 16, y + 30)
    T("Firma y sello", x + w - 53, y + 21, 5.8, "R", MUT, anchor="c")
    rr(x + 10, y + 8, 58, 11, 5.5, fill=LG); T("DATOS DE EJEMPLO", x + 15, y + 11.5, 4.8, "B", MUT, cs=0.5)

# ================= PAGE 1 · COVER =================
c.setFillColor(NAVY); c.rect(0, 0, W, H, stroke=0, fill=1)
c.setFillColor(NAVY2); c.setFillAlpha(0.55); c.circle(W - 120, H + 40, 300, stroke=0, fill=1); c.setFillAlpha(1)
c.drawImage(f"{IMG}/logo-sdm-marca.png", 50, H - 82, 34, 34, mask="auto")
T("ServDigiMed", 92, H - 70, 13, "B", white)
kicker(50, H - 128, "Propuesta · servicio nuevo", GOLD2)
T("Historias médicas", 50, H - 170, 34, "XB", white)
T("digitales,", 50, H - 210, 34, "XB", GOLD2)
T("contigo a donde vayas", 50, H - 250, 34, "XB", white)
P("La historia de cada paciente, tus informes médicos, reposos y récipes, guardados en tu web o app. Los abres en el consultorio, en otra sede o desde tu teléfono.",
  50, H - 272, 330, 12, "R", SOFT, 18)
for i, (k, v) in enumerate([("INCLUYE", "Historias · Informes · Reposos · Récipes"), ("DÓNDE", "Web · Teléfono · Computador"), ("SE UNE CON", "Tu web y tu panel médico")]):
    xx = 50 + i * 150
    T(k, xx, 70, 6.5, "B", GOLD2, cs=1); P(v, xx, 64, 145, 8, "SB", white, 11)
# cover art: informe paper behind + phone
c.saveState(); c.translate(500, 170); c.rotate(-6); paper(0, 0, 200, 270, "inf"); c.restoreState()
sx, sy, sw, sh = phone(640, 70, 150, 300)
yt = app_header(sx, sy + sh, sw, "Mis pacientes", DOC)
rr(sx + 8, yt - 22, sw - 16, 15, 7.5, fill=LG); T("Buscar paciente…", sx + 16, yt - 17.5, 6.5, "R", MUT)
yy = yt - 40
for ini, nm, sub in PATS[:5]:
    avatar(sx + 18, yy + 3, 9, ini); T(nm, sx + 32, yy + 5, 6.8, "SB", INK); T(sub, sx + 32, yy - 3, 5.3, "R", MUT)
    c.setStrokeColor(LINE); c.setLineWidth(0.5); c.line(sx + 8, yy - 10, sx + sw - 8, yy - 10); yy -= 30
rr(sx + sw - 34, sy + 10, 24, 24, 12, fill=GOLD); T("+", sx + sw - 22, sy + 16.5, 13, "B", INK, anchor="c")
T("Pantallas de ejemplo con datos ficticios", W - 40, 22, 6.5, "R", SOFT, anchor="r")
c.showPage()

# ================= PAGE 2 · QUÉ ES =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "Qué es")
title(40, H - 78, "Todo lo de tus pacientes, en un solo lugar")
P("Hoy la historia de un paciente puede estar en una carpeta, en una libreta o en el archivo de otra sede. Con este servicio la tienes en tu web o app, con tu clave, y la abres donde estés.",
  40, H - 92, 560, 11, "R", MUT, 16)
cards = [(ico_person, "Historia de cada paciente", "Datos, antecedentes, alergias, medicamentos y cada consulta, en orden por fecha."),
         (ico_doc, "Informes médicos", "Con tu membrete y los datos del paciente ya puestos. Escribes lo importante y listo."),
         (ico_cal, "Reposos", "Indicas los días y las fechas. Sale listo para imprimir, firmar y sellar."),
         (ico_rx, "Récipes", "Medicamentos e indicaciones claras. Quedan guardados en la historia del paciente.")]
cw = (W - 80 - 3 * 14) / 4
for i, (fn, t, d) in enumerate(cards):
    x = 40 + i * (cw + 14); y = 300
    rr(x, y, cw, 140, 12, fill=white, stroke=LINE)
    icobox(x + 16, y + 96, fn)
    T(t, x + 16, y + 76, 11.5, "B", NAVY)
    P(d, x + 16, y + 68, cw - 32, 9.6, "R", MUT, 14)
# antes / después
bw = (W - 80 - 14) / 2
rr(40, 80, bw, 190, 12, fill=BG, stroke=LINE)
badge(60, 236, "HOY")
bullets(["Papeles y carpetas que se llenan o se pierden", "Un archivo distinto en cada sede", "Informes y reposos escritos a mano cada vez"], 60, 218, bw - 40, 11.5, 12)
rr(40 + bw + 14, 80, bw, 190, 12, fill=NAVY)
badge(60 + bw + 14, 236, "CON SERVDIGIMED", GOLD2)
yy = 218
for it in ["La historia completa, buscando por nombre", "La misma información en todas tus sedes y en tu teléfono", "Documentos con tu membrete en pocos minutos"]:
    c.setStrokeColor(GOLD2); c.setLineWidth(1.6); c.setFillColor(NAVY); c.circle(64 + bw + 14, yy - 7, 4, stroke=1, fill=1)
    h = P(it, 76 + bw + 14, yy, bw - 50, 11.5, "R", white); yy -= h + 12
footer(2)
c.showPage()

# ================= PAGE 3 · HISTORIA =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "La historia")
title(40, H - 78, "Cada paciente,")
title(40, H - 106, "con toda su historia")
P("Abres al paciente y ves lo que necesitas antes de atenderlo: lo de siempre arriba y cada consulta debajo, de la más reciente a la más antigua.",
  40, H - 122, 230, 10.5, "R", MUT, 15.5)
bullets(["<b>Datos y antecedentes</b> del paciente en una sola vista", "<b>Alergias y medicamentos</b> resaltados para no pasarlos por alto",
         "<b>Cada consulta</b> con fecha, motivo y tus notas", "<b>Sus documentos</b>: informes, reposos y récipes que le hiciste"], 40, H - 210, 230, 10, 8)
bx, by, bw2, bh = 300, 60, W - 340, 440
top = browser(bx, by, bw2, bh, "tudominio.com · Historias (acceso privado)")
# sidebar
c.setFillColor(BG); c.rect(bx + 1, by + 1, 150, top - by - 1, stroke=0, fill=1)
T("PACIENTES", bx + 12, top - 18, 6, "B", MUT, cs=1)
rr(bx + 10, top - 38, 130, 13, 6.5, fill=white, stroke=LINE, lw=0.5); T("Buscar…", bx + 17, top - 33.5, 6, "R", MUT)
yy = top - 58
for k, (ini, nm, sub) in enumerate(PATS):
    if k == 0: rr(bx + 6, yy - 10, 138, 24, 6, fill=HexColor("#F1E7C4"))
    avatar(bx + 20, yy + 2, 8, ini); T(nm, bx + 33, yy + 4, 6.3, "SB", INK); T(sub.split(" · ")[0], bx + 33, yy - 4, 5.3, "R", MUT); yy -= 30
# main
mx = bx + 166; mw = bx + bw2 - mx - 16
avatar(mx + 16, top - 30, 15, "LE")
T("Luis Ejemplo Pérez", mx + 38, top - 27, 12, "XB", NAVY); T("45 años · C.I. V-00.000.000 · Tel. 0000-0000000", mx + 38, top - 38, 6.5, "R", MUT)
badge(mx + mw - 70, top - 34, "DATOS DE EJEMPLO", LG, MUT, 5.5)
tabs = ["Resumen", "Consultas", "Documentos"]; tx = mx
for i, t in enumerate(tabs):
    tw = pdfmetrics.stringWidth(t, "SB", 7.5) + 18
    if i == 0: rr(tx, top - 64, tw, 15, 7.5, fill=NAVY); T(t, tx + 9, top - 59.5, 7.5, "SB", white)
    else: T(t, tx + 9, top - 59.5, 7.5, "SB", MUT)
    tx += tw + 4
# three small cards
cy = top - 78; cw3 = (mw - 16) / 3
blocks = [("Antecedentes", ["Hipertensión (ejemplo)", "Cirugía de apéndice 2010"]), ("Alergias", ["Penicilina (ejemplo)"]), ("Medicamentos", ["Medicamento de ejemplo B 10 mg", "1 vez al día"])]
for i, (t, ls) in enumerate(blocks):
    x = mx + i * (cw3 + 8)
    fill = HexColor("#FDECEC") if t == "Alergias" else BG
    rr(x, cy - 62, cw3, 62, 8, fill=fill, stroke=LINE, lw=0.5)
    T(t, x + 10, cy - 14, 7.5, "B", HexColor("#B3261E") if t == "Alergias" else NAVY)
    yy = cy - 27
    for l in ls: T(l, x + 10, yy, 6.5, "R", INK); yy -= 10
# consultas timeline
T("Consultas", mx, cy - 82, 9, "B", NAVY)
yy = cy - 98
cons = [("12 dic 2026", "Control de tensión arterial", "Tensión estable. Se mantiene el tratamiento. Control en 3 meses.", "Informe · Récipe"),
        ("10 sep 2026", "Dolor de cabeza frecuente", "Se indican estudios de laboratorio y reposo de 3 días.", "Reposo"),
        ("02 jun 2026", "Primera consulta", "Historia inicial, antecedentes y alergias registrados.", "Informe")]
for d, mo, nt, docs in cons:
    c.setFillColor(GOLD); c.circle(mx + 5, yy - 3, 3.5, stroke=0, fill=1)
    c.setStrokeColor(LINE); c.setLineWidth(1); c.line(mx + 5, yy - 8, mx + 5, yy - 50)
    rr(mx + 16, yy - 48, mw - 16, 50, 8, fill=white, stroke=LINE, lw=0.6)
    T(d, mx + 26, yy - 10, 6.5, "B", KICK); T(mo, mx + 90, yy - 10, 7.5, "B", INK)
    T(nt, mx + 26, yy - 23, 6.8, "R", MUT)
    T("Documentos: " + docs, mx + 26, yy - 37, 6.3, "SB", NAVY)
    yy -= 60
footer(3, "Pantalla de ejemplo con datos ficticios")
c.showPage()

# ================= PAGE 4 · DOCUMENTOS =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "Informes, reposos y récipes")
title(40, H - 78, "Con tu membrete, listos en pocos minutos")
P("Cada documento sale con tus datos y los del paciente ya puestos. Escribes lo importante, lo imprimes, lo firmas y lo sellas como siempre. Una copia queda guardada en su historia.",
  40, H - 92, 600, 11, "R", MUT, 16)
pw, ph = 200, 300; gap = (W - 80 - 3 * pw) / 2
caps = [("inf", "Informe médico", "Motivo, hallazgos, diagnóstico y plan, con tu formato de siempre."),
        ("rep", "Reposo médico", "Días, fechas de inicio y regreso, e indicaciones."),
        ("rx", "Récipe", "Medicamentos, dosis e indicaciones, fáciles de leer.")]
for i, (k, t, d) in enumerate(caps):
    x = 40 + i * (pw + gap)
    paper(x, 125, pw, ph, k)
    T(t, x, 100, 11, "B", NAVY)
    P(d, x, 94, pw, 8.8, "R", MUT, 12.5)
footer(4, "Documentos de ejemplo con datos ficticios")
c.showPage()

# ================= PAGE 5 · TELÉFONO =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "En el teléfono")
title(40, H - 78, "A donde vayas, la historia va contigo")
P("En el consultorio, en otra sede o de guardia: entras desde tu teléfono con tu clave y ves lo mismo que en el computador.",
  40, H - 92, 600, 11, "R", MUT, 16)
pw, ph = 158, 320; gap = (W - 80 - 3 * pw) / 3
xs = [40 + gap / 2 + i * (pw + gap) for i in range(3)]
# phone 1: list
sx, sy, sw, sh = phone(xs[0], 85, pw, ph)
yt = app_header(sx, sy + sh, sw, "Mis pacientes", DOC)
rr(sx + 8, yt - 22, sw - 16, 15, 7.5, fill=LG); T("Buscar paciente…", sx + 16, yt - 17.5, 6.5, "R", MUT)
yy = yt - 40
for ini, nm, sub in PATS:
    avatar(sx + 18, yy + 3, 9, ini); T(nm, sx + 32, yy + 5, 6.8, "SB", INK); T(sub, sx + 32, yy - 3, 5.3, "R", MUT)
    c.setStrokeColor(LINE); c.setLineWidth(0.5); c.line(sx + 8, yy - 10, sx + sw - 8, yy - 10); yy -= 30
# phone 2: patient
sx, sy, sw, sh = phone(xs[1], 85, pw, ph)
yt = app_header(sx, sy + sh, sw, "Luis Ejemplo Pérez", "45 años · datos de ejemplo")
yy = yt - 12
rr(sx + 8, yy - 34, sw - 16, 34, 6, fill=HexColor("#FDECEC")); T("Alergias", sx + 15, yy - 12, 6.8, "B", HexColor("#B3261E")); T("Penicilina (ejemplo)", sx + 15, yy - 24, 6.3, "R", INK)
yy -= 44
rr(sx + 8, yy - 34, sw - 16, 34, 6, fill=BG); T("Medicamentos", sx + 15, yy - 12, 6.8, "B", NAVY); T("Medicamento de ejemplo B 10 mg", sx + 15, yy - 24, 6.3, "R", INK)
yy -= 50
T("Última consulta · 12 dic", sx + 10, yy, 7, "B", NAVY); yy -= 12
P("Tensión estable. Se mantiene el tratamiento. Control en 3 meses.", sx + 10, yy + 4, sw - 20, 6.5, "R", MUT, 9.5); yy -= 30
T("Documentos", sx + 10, yy, 7, "B", NAVY); yy -= 8
for d in ["Informe médico · 12 dic", "Récipe · 12 dic", "Reposo · 10 sep"]:
    rr(sx + 8, yy - 18, sw - 16, 16, 5, fill=white, stroke=LINE, lw=0.5); T(d, sx + 15, yy - 12.5, 6.3, "SB", INK); T("PDF", sx + sw - 15, yy - 12.5, 5.5, "B", KICK, anchor="r"); yy -= 21
# phone 3: nuevo récipe
sx, sy, sw, sh = phone(xs[2], 85, pw, ph)
yt = app_header(sx, sy + sh, sw, "Nuevo récipe", "Luis Ejemplo Pérez")
yy = yt - 14
for lab, val in [("Medicamento", "Medicamento de ejemplo A 500 mg"), ("Cómo tomarlo", "1 tableta cada 8 horas"), ("Por cuántos días", "5 días")]:
    T(lab, sx + 10, yy, 6, "SB", MUT); yy -= 5
    rr(sx + 8, yy - 15, sw - 16, 15, 5, fill=white, stroke=GRAY, lw=0.7); T(val, sx + 14, yy - 10, 6.5, "R", INK); yy -= 26
rr(sx + 8, yy - 15, sw - 16, 15, 5, fill=BG, stroke=GRAY, lw=0.7); T("+ Agregar otro medicamento", sx + 14, yy - 10, 6.3, "SB", NAVY); yy -= 26
T("Indicaciones", sx + 10, yy, 6, "SB", MUT); yy -= 5
rr(sx + 8, yy - 34, sw - 16, 34, 5, fill=white, stroke=GRAY, lw=0.7); P("Tomar después de las comidas. Volver si hay fiebre.", sx + 14, yy - 4, sw - 28, 6.3, "R", INK, 9)
rr(sx + 8, sy + 12, sw - 16, 20, 10, fill=GOLD); T("Guardar y ver PDF", sx + sw / 2, sy + 19, 7.5, "B", INK, anchor="c")
for x, (t, d) in zip(xs, [("Busca al paciente", "Por nombre, en segundos."), ("Revisa su historia", "Alergias, medicamentos y consultas."), ("Haz el documento", "Récipe, informe o reposo desde el teléfono.")]):
    T(t, x + pw / 2, 60, 10, "B", NAVY, anchor="c"); T(d, x + pw / 2, 47, 8.5, "R", MUT, anchor="c")
footer(5, "Pantallas de ejemplo con datos ficticios")
c.showPage()

# ================= PAGE 6 · CUIDADO =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "Privacidad y cuidado")
title(40, H - 78, "Datos de salud, con el cuidado que merecen")
items6 = [(ico_person, "Acceso con usuario y clave", "Solo entras tú. Nadie más ve las historias sin tu permiso."),
          (ico_person, "Tú decides quién más entra", "Por ejemplo tu secretaria, y eliges qué puede ver."),
          (ico_doc, "Conexión cifrada (https)", "En la web y en el teléfono, como la banca en línea."),
          (ico_doc, "Los datos son tuyos", "Puedes descargarlos cuando quieras, en un archivo."),
          (ico_cal, "Respaldo automático", "Una copia de seguridad para no perder información."),
          (ico_doc, "Nada se publica", "La parte pública de tu web nunca muestra historias.")]
cw6 = (W - 80 - 28) / 3
for i, (fn, t, d) in enumerate(items6):
    x = 40 + (i % 3) * (cw6 + 14); y = (H - 205) if i < 3 else (H - 315)
    rr(x, y, cw6, 95, 12, fill=white, stroke=LINE)
    icobox(x + 16, y + 52, fn, 26)
    T(t, x + 52, y + 68, 10.5, "B", NAVY)
    P(d, x + 52, y + 60, cw6 - 66, 9, "R", MUT, 13)
rr(40, 120, W - 80, 70, 12, fill=NAVY)
P("Las historias digitales te ayudan a <font color='#E5C96A'><b>ordenar tu consulta</b></font>. Los documentos se siguen firmando y sellando como siempre, y revisamos contigo lo que pide la norma de tu país para cada uno.",
  60, 174, W - 120, 11, "R", white, 16)
footer(6)
c.showPage()

# ================= PAGE 7 · CÓMO EMPEZAMOS =================
c.setFillColor(white); c.rect(0, 0, W, H, stroke=0, fill=1)
kicker(40, H - 50, "Siguientes pasos")
title(40, H - 78, "Cómo empezamos")
lw2 = 340
T("Se une con lo que ya tienes", 40, H - 110, 11, "B", NAVY)
yy = H - 124
for t, d in [("Tu web con dominio propio", "Los pacientes ven tu web pública; las historias quedan en una parte privada, solo para ti."),
             ("Tu panel médico", "Tu agenda y tus pacientes en el mismo lugar que sus historias."),
             ("También por separado", "Si quieres, empiezas solo con las historias y sumas lo demás después.")]:
    rr(40, yy - 62, lw2, 62, 10, fill=BG, stroke=LINE, lw=0.6)
    T(t, 54, yy - 20, 10.5, "B", INK); P(d, 54, yy - 28, lw2 - 28, 9.3, "R", MUT, 13)
    yy -= 72
rx0 = 420; rw = W - rx0 - 40
T("Así avanzamos", rx0, H - 110, 11, "B", NAVY)
yy = H - 124
steps = [("Conversamos", "Cómo llevas hoy tus historias y qué documentos haces más."),
         ("Armamos tus plantillas", "Informe, reposo y récipe con tu membrete y tus datos."),
         ("Lo pruebas", "Con pacientes de ejemplo, antes de usarlo con los reales."),
         ("Empiezas a usarlo", "Si tienes historias anteriores, vemos contigo cómo pasarlas.")]
for i, (t, d) in enumerate(steps):
    last = i == len(steps) - 1
    rr(rx0, yy - 52, rw, 52, 10, fill=CREAM if last else white, stroke=GOLD2 if last else LINE, lw=0.8)
    T(f"PASO {i + 1}", rx0 + 14, yy - 18, 6.5, "B", KICK, cs=1); T(t, rx0 + 60, yy - 18, 10.5, "B", INK)
    T(d, rx0 + 14, yy - 37, 9.3, "R", MUT)
    yy -= 60
# contact band
rr(40, 50, W - 80, 64, 12, fill=NAVY)
c.drawImage(f"{IMG}/logo-sdm-marca.png", 56, 64, 36, 36, mask="auto")
T("¿Te interesa? Escríbenos", 104, 88, 12, "B", white)
T("Sin precios en este documento: te preparamos una propuesta según lo que necesites.", 104, 73, 8.5, "R", SOFT)
links = [("servdigimed@morpheus-md.com", "mailto:servdigimed@morpheus-md.com"), ("t.me/servdigimed", "https://t.me/servdigimed"), ("servdigimed.morpheus-md.com", "https://servdigimed.morpheus-md.com")]
yy = 92
for txt, url in links:
    T(txt, W - 60, yy, 8.5, "SB", GOLD2, anchor="r")
    tw = pdfmetrics.stringWidth(txt, "SB", 8.5)
    c.linkURL(url, (W - 60 - tw, yy - 2, W - 60, yy + 9), relative=0)
    yy -= 13
footer(7)
c.showPage()
c.save()
print("ok")
