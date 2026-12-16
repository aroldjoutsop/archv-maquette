"""Generate illustrated placeholder scenes (SVG) for the Sainte Bernadette demo.
Each file in public/sites/cmsb/img/ can be replaced by a real photo with the same base name (.jpg)."""
import os, re, runpy
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'sites', 'cmsb', 'img')
SK = ['#5a3825', '#6b4429', '#7a4e2f', '#4a2e1f', '#8a5a36']

def person(x, y, s=1.0, skin=0, top='#ffffff', bottom='#2b4a73', coat=False, hair='#1c120c', steth=False, sit=False, female=False, cap=False):
    k = SK[skin % len(SK)]
    g = [f'<g transform="translate({x} {y}) scale({s})">']
    if sit:
        g.append(f'<rect x="-34" y="70" width="68" height="34" rx="12" fill="{bottom}"/><rect x="18" y="96" width="18" height="70" rx="8" fill="{bottom}"/><rect x="-36" y="96" width="18" height="70" rx="8" fill="{bottom}"/>')
    else:
        g.append(f'<rect x="-26" y="78" width="22" height="112" rx="10" fill="{bottom}"/><rect x="4" y="78" width="22" height="112" rx="10" fill="{bottom}"/>')
    body = '#ffffff' if coat else top
    g.append(f'<path d="M-40 92 Q-40 22 0 18 Q40 22 40 92 L36 104 L-36 104z" fill="{body}"/>')
    if coat:
        g.append(f'<path d="M-10 22 L0 60 L10 22z" fill="{top}"/><path d="M0 24 L0 104" stroke="#dfe7f1" stroke-width="2"/><rect x="14" y="44" width="14" height="10" rx="2" fill="#4a8fe0"/>')
    g.append(f'<rect x="-48" y="30" width="16" height="66" rx="8" fill="{body}"/><rect x="32" y="30" width="16" height="66" rx="8" fill="{body}"/>')
    g.append(f'<circle cx="-40" cy="100" r="8" fill="{k}"/><circle cx="40" cy="100" r="8" fill="{k}"/>')
    g.append(f'<rect x="-8" y="6" width="16" height="16" fill="{k}"/><ellipse cx="0" cy="-14" rx="22" ry="25" fill="{k}"/>')
    if female:
        g.append(f'<path d="M-24 -14 Q-26 -44 0 -42 Q26 -44 24 -14 Q22 -30 0 -32 Q-22 -30 -24 -14z" fill="{hair}"/><ellipse cx="0" cy="-42" rx="16" ry="10" fill="{hair}"/>')
    else:
        g.append(f'<path d="M-22 -18 Q-22 -40 0 -40 Q22 -40 22 -18 Q18 -32 0 -32 Q-18 -32 -22 -18z" fill="{hair}"/>')
    if cap:
        g.append('<path d="M-22 -30 Q0 -50 22 -30 L20 -24 L-20 -24z" fill="#ffffff"/><rect x="-4" y="-40" width="8" height="8" fill="#e34d4d"/><rect x="-8" y="-36" width="16" height="2" fill="#e34d4d"/>')
    g.append('<circle cx="-8" cy="-14" r="2.2" fill="#1a1a1a"/><circle cx="8" cy="-14" r="2.2" fill="#1a1a1a"/><path d="M-7 -2 Q0 4 7 -2" stroke="#2a160d" stroke-width="2" fill="none" stroke-linecap="round"/>')
    if steth:
        g.append('<path d="M-14 24 Q-18 60 0 66 Q18 60 14 24" stroke="#2c3e50" stroke-width="3" fill="none"/><circle cx="0" cy="68" r="5" fill="#94a3b8"/>')
    g.append('</g>')
    return ''.join(g)

def child(x, y, s=1.0, skin=1, top='#f2674a'):
    return person(x, y, 0.55 * s, skin, top, '#3b5b8a')

def room(wall='#eaf2fb', floor='#d8e3ef'):
    return (f'<rect width="1600" height="900" fill="{wall}"/>'
            f'<rect y="640" width="1600" height="260" fill="{floor}"/>'
            '<rect y="636" width="1600" height="8" fill="#c7d5e6"/>')

def svg(body, w=1600, h=900):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice">{body}</svg>'

def window(x, y, w=260, h=220):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#fff"/>'
            f'<rect x="{x+10}" y="{y+10}" width="{w-20}" height="{h-20}" fill="#9fd0f5"/>'
            f'<path d="M{x+10} {y+h-60} Q{x+w/2} {y+h-110} {x+w-10} {y+h-70} V{y+h-10} H{x+10}z" fill="#79b77f"/>'
            f'<rect x="{x+w/2-3}" y="{y+10}" width="6" height="{h-20}" fill="#fff"/>')

def plant(x, y):
    return (f'<rect x="{x-22}" y="{y}" width="44" height="52" rx="6" fill="#f2f5f9"/>'
            f'<path d="M{x} {y} Q{x-50} {y-60} {x-10} {y-110} Q{x} {y-50} {x} {y}z" fill="#3f9a5c"/>'
            f'<path d="M{x} {y} Q{x+50} {y-70} {x+16} {y-120} Q{x+6} {y-50} {x} {y}z" fill="#57b174"/>')

def logo_sign(x, y, text, size=34):
    return (f'<g transform="translate({x} {y})"><rect x="-12" y="-36" width="36" height="36" rx="8" fill="#4a8fe0"/>'
            '<rect x="0" y="-30" width="12" height="24" fill="#fff"/><rect x="-6" y="-24" width="24" height="12" fill="#fff"/>'
            f'<text x="40" y="-8" font-family="Urbanist,Arial,sans-serif" font-size="{size}" font-weight="600" fill="#2f6fc4">{text}</text></g>')

scenes = {}
# Accueil / reception
scenes['accueil'] = svg(room('#f4f7fb', '#e6ebf1') +
    '<path d="M0 0 H1600 V120 Q800 200 0 120z" fill="#ffffff"/><path d="M200 150 Q800 230 1400 150" stroke="#cfe3ff" stroke-width="10" fill="none"/>' +
    '<g fill="#fff" stroke="#dbe5f0" stroke-width="2"><rect x="560" y="170" width="70" height="80"/><rect x="900" y="170" width="70" height="80"/></g>'
    '<text x="595" y="230" text-anchor="middle" font-family="Urbanist,Arial" font-size="54" font-weight="700" fill="#2f6fc4">1</text>'
    '<text x="935" y="230" text-anchor="middle" font-family="Urbanist,Arial" font-size="54" font-weight="700" fill="#2f6fc4">2</text>' +
    logo_sign(600, 380, 'sainte bernadette', 44) +
    person(800, 470, 1.25, 0, '#4a8fe0', '#24476f', coat=True, female=True) +
    '<path d="M380 560 Q800 500 1220 560 L1220 700 Q800 650 380 700z" fill="#ffffff" stroke="#d5dfeb" stroke-width="3"/>'
    '<path d="M380 690 Q800 640 1220 690" stroke="#bfe0ff" stroke-width="6" fill="none"/>' +
    person(1120, 560, 1.35, 2, '#f2674a', '#2c3e50', female=True) + child(1180, 660, 1.2, 3, '#ffd166') +
    plant(1460, 640) + plant(150, 640) +
    '<rect x="1300" y="300" width="230" height="140" rx="8" fill="#1f3b63"/><g fill="#7fb2f0"><rect x="1316" y="318" width="198" height="14"/><rect x="1316" y="344" width="160" height="10"/><rect x="1316" y="366" width="180" height="10"/><rect x="1316" y="388" width="140" height="10"/></g>')
# Consultation
scenes['consultation'] = svg(room() + window(1150, 150) +
    '<rect x="200" y="180" width="300" height="200" rx="10" fill="#fff"/><g stroke="#4a8fe0" stroke-width="4" fill="none"><path d="M230 300 H290 L310 240 L340 340 L360 280 H470"/></g>' +
    '<rect x="420" y="520" width="520" height="24" rx="8" fill="#b98b5e"/><rect x="440" y="544" width="20" height="140" fill="#9c7350"/><rect x="900" y="544" width="20" height="140" fill="#9c7350"/>'
    '<rect x="520" y="470" width="120" height="50" rx="6" fill="#dfe7f1"/>' +
    person(520, 360, 1.5, 3, '#2f6fc4', '#2b3d55', coat=True, steth=True, sit=True) +
    person(1040, 370, 1.45, 1, '#e8a33d', '#6b3f86', female=True, sit=True) + child(1160, 500, 1.4, 4, '#4ecdc4') +
    plant(1500, 640))
# Echographie
scenes['echographie'] = svg(room('#e9f0f9', '#d5e0ec') +
    '<rect x="250" y="520" width="700" height="60" rx="20" fill="#ffffff" stroke="#cdd9e6" stroke-width="3"/><rect x="300" y="580" width="20" height="110" fill="#9fb3c8"/><rect x="880" y="580" width="20" height="110" fill="#9fb3c8"/>'
    '<ellipse cx="330" cy="505" rx="70" ry="26" fill="#e6edf5"/>'
    '<g transform="translate(640 470) rotate(-90)"><rect x="-26" y="-130" width="52" height="300" rx="26" fill="#f2c6d6"/></g>'
    '<ellipse cx="320" cy="470" rx="34" ry="38" fill="#5a3825"/><path d="M290 452 Q320 420 352 452" fill="#1c120c"/>'
    '<rect x="1050" y="250" width="300" height="200" rx="14" fill="#16233a"/><rect x="1066" y="266" width="268" height="168" rx="6" fill="#0b1424"/>'
    '<path d="M1110 420 L1200 290 L1290 420z" fill="#3b4f70" opacity=".8"/><ellipse cx="1200" cy="370" rx="34" ry="24" fill="#c8d6ea" opacity=".85"/>'
    '<rect x="1110" y="450" width="200" height="30" fill="#d1dbe7"/><rect x="1170" y="480" width="80" height="200" fill="#c4d0de"/><rect x="1120" y="680" width="180" height="18" rx="9" fill="#9fb3c8"/>' +
    person(980, 400, 1.45, 0, '#4a8fe0', '#24476f', coat=True, female=True) + window(120, 120, 220, 180))
# Laboratoire / chambre / exterieur / domicile from earlier 600x500 scenes
ns = runpy.run_path('/home/user/cmsb/scenes.py')
for name, key in (('exterieur', 'S1'), ('laboratoire', 'S2'), ('domicile', 'S3')):
    s = ns[key]
    s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1).replace('aria-hidden="true"', '')
    s = s.replace('Plus Jakarta Sans,Inter,sans-serif', 'Urbanist,Arial,sans-serif')
    scenes[name] = s
scenes['chambre'] = svg(room('#eef4fb', '#dbe4ee') + window(1100, 140, 300, 240) +
    '<rect x="300" y="470" width="640" height="60" rx="14" fill="#ffffff" stroke="#cdd9e6" stroke-width="3"/><rect x="300" y="380" width="30" height="300" rx="8" fill="#8aa1bb"/><rect x="910" y="440" width="30" height="240" rx="8" fill="#8aa1bb"/>'
    '<rect x="340" y="430" width="160" height="50" rx="20" fill="#ffffff" stroke="#e1e8f0"/><rect x="480" y="440" width="430" height="60" rx="18" fill="#bcd8f6"/>'
    '<ellipse cx="430" cy="420" rx="32" ry="36" fill="#6b4429"/><path d="M400 404 Q430 376 460 404" fill="#1c120c"/>'
    '<rect x="1000" y="250" width="8" height="440" fill="#9fb3c8"/><rect x="972" y="250" width="64" height="8" fill="#9fb3c8"/><rect x="1020" y="262" width="34" height="56" rx="8" fill="#d6ecff" stroke="#9fb3c8"/>' +
    person(700, 360, 1.4, 2, '#4ecdc4', '#24476f', coat=True, female=True, cap=True) + plant(170, 640))

# Pédiatrie: doctor with a mother and a small child, growth chart and toys
scenes['pediatrie'] = svg(room('#fdf6ec', '#efe3d2') + window(1180, 140, 240, 200) +
    '<rect x="160" y="160" width="90" height="420" rx="10" fill="#ffffff" stroke="#e7d9c5" stroke-width="3"/>'
    + ''.join(f'<rect x="170" y="{180+i*50}" width="70" height="6" fill="{c}"/>' for i, c in enumerate(['#f2674a','#ffd166','#4ecdc4','#4a8fe0','#9b7be0','#57b174','#f2674a','#ffd166'])) +
    '<circle cx="420" cy="250" r="44" fill="#ffd166"/><path d="M380 250 Q420 300 460 250" stroke="#f2674a" stroke-width="6" fill="none"/>'
    '<rect x="320" y="600" width="60" height="40" rx="6" fill="#f2674a"/><rect x="390" y="610" width="40" height="30" rx="6" fill="#4ecdc4"/><circle cx="460" cy="625" r="18" fill="#4a8fe0"/>' +
    '<rect x="620" y="520" width="420" height="40" rx="14" fill="#ffffff" stroke="#e1d4c1" stroke-width="3"/><rect x="650" y="560" width="18" height="120" fill="#cbb79c"/><rect x="990" y="560" width="18" height="120" fill="#cbb79c"/>' +
    person(600, 380, 1.45, 4, '#4ecdc4', '#24476f', coat=True, steth=True, female=True) +
    child(840, 445, 1.5, 1, '#ffd166') +
    person(1120, 370, 1.45, 2, '#9b7be0', '#2c3e50', female=True) + plant(1500, 640))
# Chirurgie dentaire: dental chair, lamp, dentist and patient
scenes['dentaire'] = svg(room('#eef7f7', '#d9e8e8') + window(140, 130, 240, 200) +
    '<path d="M560 560 L1000 470 L1060 520 L620 620z" fill="#4ecdc4"/><rect x="760" y="600" width="60" height="90" fill="#9fb3c8"/><rect x="700" y="680" width="180" height="20" rx="10" fill="#8aa1bb"/>'
    '<ellipse cx="1010" cy="470" rx="34" ry="38" fill="#4a2e1f"/><path d="M980 452 Q1010 420 1042 452" fill="#1c120c"/><rect x="980" y="490" width="60" height="16" rx="8" fill="#4a8fe0"/>'
    '<path d="M900 140 L900 260 L980 330" stroke="#8aa1bb" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="1000" cy="345" rx="60" ry="26" fill="#ffffff" stroke="#cdd9e6" stroke-width="4"/><ellipse cx="1000" cy="352" rx="40" ry="12" fill="#fff6c9"/>'
    '<path d="M1000 365 L960 470 L1040 470z" fill="#fff6c9" opacity=".45"/>' +
    person(760, 360, 1.45, 3, '#4a8fe0', '#24476f', coat=True, female=True, cap=False) +
    '<rect x="1200" y="420" width="220" height="24" rx="8" fill="#ffffff" stroke="#cdd9e6"/><rect x="1300" y="444" width="16" height="240" fill="#9fb3c8"/>'
    '<g fill="#ffffff" stroke="#9fb3c8" stroke-width="3"><path d="M1240 390 q20 -30 40 0 q-6 30 -10 30 q-10 -14 -20 0 q-6 0 -10 -30z"/></g>' + plant(1500, 640))
# Maternité / gynécologie: pregnant patient and doctor, ultrasound print on the wall
scenes['maternite'] = svg(room('#fbf1f4', '#eddde3') + window(1160, 140, 260, 220) +
    '<rect x="200" y="180" width="260" height="190" rx="10" fill="#1d2b44"/><rect x="214" y="194" width="232" height="162" rx="4" fill="#0b1424"/><ellipse cx="330" cy="280" rx="64" ry="44" fill="#c8d6ea" opacity=".8"/><circle cx="300" cy="266" r="20" fill="#e6eef8" opacity=".9"/>'
    '<rect x="520" y="540" width="520" height="24" rx="8" fill="#ffffff" stroke="#e3cfd7" stroke-width="3"/><rect x="540" y="564" width="18" height="120" fill="#cdb2bd"/><rect x="1000" y="564" width="18" height="120" fill="#cdb2bd"/>' +
    person(620, 380, 1.45, 0, '#9b7be0', '#2b3d55', coat=True, steth=True, female=True, sit=True) +
    person(960, 380, 1.45, 2, '#f28fb1', '#6b3f86', female=True, sit=True) +
    '<ellipse cx="960" cy="470" rx="38" ry="34" fill="#f28fb1"/>' +
    '<g transform="translate(1260 520)"><circle r="40" fill="#ffffff" stroke="#e3cfd7" stroke-width="3"/><path d="M0 14 C-30 -10 -14 -34 0 -16 C14 -34 30 -10 0 14z" fill="#f2674a"/></g>' + plant(140, 640))
# L'équipe: a team of carers in front of the centre sign
scenes['equipe'] = svg(room('#eef4fb', '#dbe4ee') +
    '<rect x="0" y="0" width="1600" height="240" fill="#4382d3"/><path d="M0 240 H1600" stroke="#2f6fc4" stroke-width="8"/>'
    '<g transform="translate(560 150)"><rect x="-12" y="-46" width="46" height="46" rx="10" fill="#ffffff"/><rect x="4" y="-40" width="14" height="34" fill="#4382d3"/><rect x="-6" y="-30" width="34" height="14" fill="#4382d3"/>'
    '<text x="54" y="-12" font-family="Urbanist,Arial,sans-serif" font-size="50" font-weight="600" fill="#ffffff">sainte bernadette</text></g>' +
    person(330, 400, 1.5, 4, '#4ecdc4', '#24476f', coat=True, female=True, cap=True) +
    person(560, 380, 1.6, 0, '#2f6fc4', '#2b3d55', coat=True, steth=True) +
    person(800, 370, 1.65, 3, '#9b7be0', '#2b3d55', coat=True, steth=True, female=True) +
    person(1040, 380, 1.6, 1, '#4a8fe0', '#24476f', coat=True) +
    person(1270, 400, 1.5, 2, '#f2674a', '#24476f', coat=True, female=True) + plant(120, 640) + plant(1490, 640))
for name, s in scenes.items():
    with open(os.path.join(OUT, f'{name}.svg'), 'w') as f:
        f.write(s)
    print(name, len(s))
