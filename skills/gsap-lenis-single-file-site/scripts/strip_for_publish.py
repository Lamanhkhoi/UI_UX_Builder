"""Strip comments from a single-file site and report AI-trace words before publishing.

Usage: python strip_for_publish.py SRC.html DST.html
Removes /* */ in <style> and inline <script>, whole-line // comments, trailing // comments
when the quotes before them are balanced, and all <!-- --> HTML comments. External
<script src> tags are untouched. Prints leftover marker words; read those lines before
deleting anything (input placeholder= and String.replace are legitimate).
"""
import io, re, sys

MARKERS = ['REPLACE', 'SAMPLE', 'TODO', '@@', 'prompt', 'claude', 'generated', 'lorem', 'motionsites', '\u2014', '\u2013']


def strip_block(code):
    return re.sub(r'/\*.*?\*/', '', code, flags=re.S)


def strip_lines(code):
    out = []
    for line in code.split('\n'):
        if re.match(r'^\s*//', line):
            continue
        cut = None
        for m in re.finditer(r'\s//\s', line):
            pre = line[:m.start()]
            if pre.count("'") % 2 == 0 and pre.count('"') % 2 == 0 and pre.count('`') % 2 == 0:
                cut = m.start()
                break
        out.append(line[:cut].rstrip() if cut is not None else line)
    return '\n'.join(out)


def main(src, dst):
    s = io.open(src, encoding='utf-8').read()
    s = re.sub(r'(<style[^>]*>)(.*?)(</style>)',
               lambda m: m.group(1) + re.sub(r'\n[ \t]*\n+', '\n', strip_block(m.group(2))) + m.group(3), s, flags=re.S)
    s = re.sub(r'(<script(?![^>]*\bsrc=)[^>]*>)(.*?)(</script>)',
               lambda m: m.group(1) + re.sub(r'\n[ \t]*\n(?:[ \t]*\n)+', '\n\n', strip_lines(strip_block(m.group(2)))) + m.group(3),
               s, flags=re.S)
    s = re.sub(r'[ \t]*<!--.*?-->[ \t]*\n?', '', s, flags=re.S)
    io.open(dst, 'w', encoding='utf-8', newline='\n').write(s)
    lines = s.split('\n')
    for mk in MARKERS:
        hits = [i + 1 for i, l in enumerate(lines) if mk.lower() in l.lower()]
        if hits:
            print(f'{mk!r}: lines {hits[:12]}')
    print('written', dst, len(lines), 'lines')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
