"""Alertas de preço: quando a melhor oferta de um celular cai, avisa (push e e-mail) quem pediu
um valor que acabou de ser alcançado. Roda no GitHub Actions a cada mudança em data/celulares.json.
Cada pessoa tem a etiqueta a_<id do celular> = valor pedido (gravada pelo site no OneSignal).
Só recebe quem tem valor entre o preço novo e o preço anterior, ou seja, cada alerta toca uma vez."""
import json, os, subprocess, sys, urllib.request

APP_ID = '4b07910e-569d-46df-8be1-beafee8b0d5e'
KEY = os.environ.get('ONESIGNAL_REST_KEY', '').strip()
SITE = 'https://bugsale.com.br/'
if not KEY:
    print('ONESIGNAL_REST_KEY não configurada: nada a enviar.'); sys.exit(0)

def carrega(ref):
    try: return json.loads(subprocess.check_output(['git', 'show', f'{ref}:data/celulares.json']))
    except Exception: return []

def melhores(dados):
    out = {}
    for c in dados:
        l = [o for o in (c.get('ofertas') or {}).get('lista', []) if o.get('preco')]
        if l: out[c['id']] = (c, min(l, key=lambda o: o['preco']))
    return out

def brl(v): return 'R$ ' + f'{v:,.0f}'.replace(',', '.')
def versao(o): return ' · '.join(x for x in [f"{o['ram']} GB RAM" if o.get('ram') else '', (f"{o['gb']//1000} TB" if o.get('gb', 0) >= 1000 else f"{o['gb']} GB") if o.get('gb') else ''] if x)

antes, agora = melhores(carrega('HEAD~1')), melhores(carrega('HEAD'))
enviados = 0
for pid, (c, o) in agora.items():
    if pid not in antes: continue
    ant = antes[pid][1]['preco']; novo = o['preco']
    if novo >= ant: continue
    filtros = [{'field': 'tag', 'key': f'a_{pid}', 'relation': '>', 'value': str(int(novo) - 1)},
               {'field': 'tag', 'key': f'a_{pid}', 'relation': '<', 'value': str(int(ant))}]
    nome = c.get('nome', pid); v = versao(o)
    titulo = f'Seu alerta: {nome} chegou a {brl(novo)}'
    texto = f'{v + " · " if v else ""}{o["loja"]}. Abaixo do valor que você pediu.'
    url = f'{SITE}ofertas.html#of-{pid}'
    for canal in ('push', 'email'):
        corpo = {'app_id': APP_ID, 'filters': filtros, 'target_channel': canal}
        if canal == 'push':
            corpo.update({'headings': {'pt': titulo, 'en': titulo}, 'contents': {'pt': texto, 'en': texto},
                          'url': url, 'chrome_web_icon': SITE + 'img/favicon.svg'})
        else:
            corpo.update({'email_subject': titulo, 'email_body':
                f'<p><b>{nome}</b> ({v}) está por <b>{brl(novo)}</b> {"no" if o["loja"] in ("Magalu","Mercado Livre") else "na"} {o["loja"]}.</p>'
                f'<p><a href="{url}">Ver a oferta na Bugsale</a></p><p style="font-size:12px;color:#888">Você pediu este alerta no site bugsale.com.br.</p>'})
        req = urllib.request.Request('https://api.onesignal.com/notifications', data=json.dumps(corpo).encode(),
              headers={'Content-Type': 'application/json', 'Authorization': f'Key {KEY}'})
        try:
            r = json.load(urllib.request.urlopen(req, timeout=30)); enviados += 1
            print(pid, canal, ant, '->', novo, r.get('id'), r.get('errors', ''))
        except Exception as e:
            print(pid, canal, 'erro:', getattr(e, 'read', lambda: b'')().decode()[:300] or e)
print('notificações disparadas:', enviados)
