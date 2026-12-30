"""Bind a consent-scoped issue to the offline adventure renderer."""
import base64
import re


def validate(cfg, art, active, cutoff):
    if cfg.get('cover') is not None and cfg['cover'] not in art:
        raise ValueError('找不到封面图片代号')
    months=cfg.get('months',{})
    if not isinstance(months,dict) or not set(months).issubset(map(str,active)):
        raise ValueError('月份须为有记录的数字月份 1–12，不加前导零。没有用量记录的作品可单独放在作品图鉴。')
    for key,item in months.items():
        if not isinstance(item,dict): raise ValueError('请核对月份编选格式')
        event=item.get('event')
        if 'counter' in item:
            from datetime import date
            day,word,n=item['counter']
            when=date.fromisoformat(day)
            if (event or when.year!=cutoff.year or when>cutoff or str(when.month)!=key
                or type(n)!=int or not 2<=n<=99999 or not isinstance(word,str) or not 1<=len(word)<=8):
                raise ValueError('手工核对的日期、短句或计数无效')
        if event is None: continue
        if not isinstance(event,dict) or event.get('effect','chest') not in ['chest','light','paper','flip']:
            raise ValueError('未知互动，请选 chest / light / paper / flip')
        for field,n in [('prompt',26),('button',14),('result',68)]:
            if not isinstance(event.get(field),str) or not 0<len(event[field].strip())<=n:
                raise ValueError(f'互动 {field} 需填写 1–{n} 字')


def render(d, book, assets, pack, highlights=False):
    # Remap ranges after optional sections; no hard-coded page or month indices.
    pages,groups=[],[]
    names={'OPEN':'冒险起点','WORDS':'聊天习惯','DATA':'年度足迹','MONTH':'时光地图',
           'SHOW':'作品图鉴','WIN':'隐藏成就','QUIZ':'回忆宝箱','YOU':'AI 眼中的我',
           'END':'年度结算','MAIL':'给我的一封信'}
    for i,(first,title,code) in enumerate(book['groups']):
        last=book['groups'][i+1][0] if i+1<len(book['groups']) else len(book['pages'])
        block=book['pages'][first:last]
        if not block:continue
        groups.append([len(pages),names.get(code,title),code])
        for p in block:
            k=p['kind']
            if not pages:p=dict(kind='cover',title='开始冒险')
            elif k=='original':
                key=p['key']
                p=dict(p,kind=key)
                if key=='end':p['title']='通关'
                if key=='poster':p['title']='年度海报'
            elif k=='calendar':p['title']='时光地图'
            elif k=='chart':p['kind']='activity'
            elif k=='card' and code=='END':p=dict(kind='poster',title='年度海报')
            elif k=='month':
                _,_,p['tokens'],p['partial']=next(r for r in d['usage'] if r[0]==p['month'])
            pages.append(p)
    if not any(p['kind']=='poster' for p in pages):
        idx=next((i for i,p in enumerate(pages) if p['kind']=='letter'),len(pages))
        pages.insert(idx,dict(kind='poster',title='年度海报'))
        for g in groups:
            if g[0]>=idx:g[0]+=1
        groups.append([idx,'年度结算','END'])
        groups.sort()
    book.update(groups=groups,pages=pages,highlights=highlights)
    # Keep only used data in an offline file. No session IDs or source paths.
    for key in ('dates','track','downloads'):d.pop(key,None)
    fields=dict(YEAR=str(d['year']),BOOK=pack(book),DATA=pack(d),
                ATLAS=base64.b64encode((assets/'atlas.png').read_bytes()).decode(),
                JS='\n'.join((assets/key).read_text(encoding='utf8') for key in ['sprites.js','pixel.js','pixel-ui.js']))
    return re.sub('@@([A-Z]+)@@',lambda m:fields[m[1]],(assets/'pixel.html').read_text(encoding='utf8'))
