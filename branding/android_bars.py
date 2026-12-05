"""Pinta as barras do Android (status em cima, navegação embaixo) com as cores do tema Cisza.
Claro: #F6F0E4 com ícones escuros. Escuro (modo noturno do aparelho): #1A1715 com ícones claros.
Roda no GitHub Actions depois de `npx cap add android`."""
import os, re, sys

res = sys.argv[1] if len(sys.argv) > 1 else 'android/app/src/main/res'
path = os.path.join(res, 'values', 'styles.xml')
src = open(path, encoding='utf-8').read()

def themed(xml, bg, light_icons_dark):
    flag = 'true' if light_icons_dark else 'false'
    items = (
        f'        <item name="android:statusBarColor">{bg}</item>\n'
        f'        <item name="android:navigationBarColor">{bg}</item>\n'
        f'        <item name="android:windowBackground">@drawable/polski_bg</item>\n'
        f'        <item name="android:windowLightStatusBar" tools:targetApi="23">{flag}</item>\n'
        f'        <item name="android:windowLightNavigationBar" tools:targetApi="27">{flag}</item>\n'
    )
    if 'xmlns:tools' not in xml:
        xml = xml.replace('<resources>', '<resources xmlns:tools="http://schemas.android.com/tools">', 1)
    def add(m):
        body = m.group(0)
        body = re.sub(r'\s*<item name="android:(statusBarColor|navigationBarColor|windowBackground|windowLightStatusBar|windowLightNavigationBar)"[^<]*</item>', '', body)
        return body.replace('</style>', items + '    </style>')
    return re.sub(r'<style name="AppTheme\.NoActionBar"[\s\S]*?</style>', add, xml)

light = themed(src, '#F6F0E4', True)
night = themed(src, '#1A1715', False)
if light == src:
    sys.exit('Estilo AppTheme.NoActionBar não encontrado em ' + path)

open(path, 'w', encoding='utf-8').write(light)
os.makedirs(os.path.join(res, 'values-night'), exist_ok=True)
open(os.path.join(res, 'values-night', 'styles.xml'), 'w', encoding='utf-8').write(night)

# Fundo da janela (aparece antes do app carregar), no mesmo tom das barras
for folder, color in (('drawable', '#F6F0E4'), ('drawable-night', '#1A1715')):
    os.makedirs(os.path.join(res, folder), exist_ok=True)
    open(os.path.join(res, folder, 'polski_bg.xml'), 'w', encoding='utf-8').write(
        f'<?xml version="1.0" encoding="utf-8"?>\n<shape xmlns:android="http://schemas.android.com/apk/res/android"><solid android:color="{color}"/></shape>\n')
print('barras do sistema pintadas: claro #F6F0E4, escuro #1A1715')
