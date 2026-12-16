"""Draw Koga Mono. Each hex pair describes one row, top to bottom.
Run from the project root with Python 3 and fonttools installed.
"""
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from pathlib import Path
import unicodedata as ud

# 7 pixel caps, 5 pixel lowercase, 2 pixel descenders. Fixed cell spacing.
patterns={}
def group(chars,rows):
    assert len(chars)==len(rows.split()),chars
    patterns.update(zip(chars,rows.split()))

group('ABCDEFGHIJKLMNOPQRSTUVWXYZ','''
0e11111f111111 1e11111e11111e 0e11101010110e 1e11111111111e
1f10101e10101f 1f10101e101010 0e11101711110e 1111111f111111
07020202020207 07010101010906 11121418141211 1010101010101f
111b1515111111 11191515131111 0e11111111110e 1e11111e101010
0e11111115120d 1e11111e141211 0f10100e01011e 1f040404040404
1111111111110e 111111110a0a04 1111111515150a 11110a040a1111
11110a04040404 1f01020408101f''')
group('abcdefghijklmnopqrstuvwxyz','''
00000e010f110f 10101e1111111e 00000708080807 01010f1111110f
00000e111f100e 0304040e040404 00000f1111110f010e 10101e11111111
01000101010101 010003010101010106 0808090a0c0a09 02020202020201
00001a15151515 00001e11111111 00000e1111110e 00001e1111111e1010
00000f1111110f0101 00000b0c080808 0000070806010e 04040e04040403
0000111111110f 00001111110a04 0000111115150a 0000110a040a11
0000111111110f010e 00000f0102040f''')
group('0123456789','''
0e11131519110e 02060202020207 0e11010204081f 1e01010e01011e
02060a121f0202 1f101e0101110e 0608101e11110e 1f010204080808
0e11110e11110e 0e11110f01020c''')
group('!?.,:;\'"`','''
01010101010001 0e110102040004 00000000000001 0000000000000102
00000100000100 0000010000010102 01010000000000 05050000000000 02010000000000''')
group('()[]{}<>','''
01020404040201 04020101010204 03020202020203 03010101010103
03020204020203 06020201020206 00010204020100 00040201020400''')
group('+-=/\\_*|~^','''
000004041f0404 0000000f000000 00001f001f0000 01010204081010
10100804020101 0000000000001f 00040e040a0000 01010101010101
00000916000000 040a1100000000''')
group('@#$%&','''
0e11171716100f 0a0a1f0a1f0a0a 040f140e051e04 19190204081313 0c12140c15120d''')
group('‘’“”–—…·•¡¿','''
01020000000000 01010200000000 050a0000000000 05050a00000000
0000001f000000 0000001f000000 00000000000015 00000001000000 00000707070000
01000101010101 0400040810110e''')
patterns[' ']='00'
patterns['\u00a0']='00'
patterns['ß']='0609090a09090a'
design={}
for ch,data in patterns.items():
    rows=list(bytes.fromhex(data))
    width=max(rows).bit_length()
    design[ch]=({(x,6-y) for y,row in enumerate(rows) for x in range(width) if row & (1<<(width-x-1))},width or 2)
# Diacritics for Portuguese, Spanish and other Latin text.
for n in range(192,384):
    ch=chr(n)
    parts=ud.normalize('NFD',ch)
    if len(parts)!=2 or parts[0] not in design: continue
    base,accent=parts
    dots={'́':[(0,0),(1,1)],'̀':[(0,0),(-1,1)],'̂':[(-1,0),(0,1),(1,0)],'̈':[(-1,0),(1,0)],'̃':[(-2,0),(-1,1),(0,0),(1,1)],'̧':[(0,-1),(-1,-2)]}.get(accent)
    if not dots:continue
    pixels,w=design[base]
    if base=='i':pixels={(1,y) for y in range(5)};w=3
    y=0 if accent=='̧' else 8 if base.isupper() else 6
    design[ch]=(pixels|{(w//2+x,y+dy) for x,dy in dots},w)

# A two-cell grid for Japanese lettering, cap center at y=3.
def full(ch,rows):
    rows=rows.strip().split()
    assert len(rows) in (11,12) and all(len(row)==11 for row in rows),ch
    design[ch]=({(x,len(rows)-3-y) for y,row in enumerate(rows) for x,p in enumerate(row) if p=='#'},11)

full("古","""
.....#.....
.....#.....
###########
.....#.....
.....#.....
.#########.
.#.......#.
.#.......#.
.#.......#.
.#########.
.#.......#.
""")
full("賀","""
..#........
######.####
..#..#.#..#
.#...#.#..#
#..##..####
..#######..
..#.....#..
..#######..
..#.....#..
..#######..
...#...#...
.##.....##.
""")
full("寛","""
.....#.....
###########
#..#...#..#
.#########.
...#...#...
..#######..
..#.....#..
..#######..
..#.....#..
..#######..
...#..#...#
.##....###.
""")
full("志","""
.....#.....
###########
.....#.....
.....#.....
.#########.
....#......
.....#.....
.#.#..#..#.
.#.#...#..#
#..#....#.#
....#####..
""")
full("こ","""
...........
...........
..#######..
.......#...
...........
...........
..#........
.#.........
.#.........
..########.
...........
""")
full("ん","""
.....#.....
.....#.....
....#......
....#......
...#.......
...###.....
..#...#....
..#...#...#
.#....#...#
.#.....###.
...........
""")
full("に","""
...........
..#........
.#...#####.
.#.........
.#.........
.#.........
.#.#.#.....
.##..#.....
.#....####.
.#.........
...........
""")
full("ち","""
....#......
....#......
.########..
...#.......
..#........
..#.#####..
..##.....#.
.........#.
........#..
....####...
...........
""")
full("は","""
...........
.#.....#...
.#.....#...
.#..######.
.#.....#...
.#.....#...
.#.....#...
.#..####...
.#.#...###.
.#..###....
...........
""")
full("！","""
...........
.....#.....
.....#.....
.....#.....
.....#.....
.....#.....
.....#.....
...........
.....#.....
...........
...........
""")
full("コ","""
...........
...........
.#########.
.........#.
.........#.
.........#.
.........#.
.........#.
.#########.
.........#.
...........
""")
full("ガ","""
....#..#.#.
....#...#.#
....#......
.#########.
....#....#.
....#....#.
...#.....#.
...#.....#.
..#......#.
.#.....##..
...........
""")
full("チ","""
.......##..
..#####....
.....#.....
.....#.....
###########
.....#.....
.....#.....
....#......
...#.......
..#........
...........
""")
full("ャ","""
...........
...........
...#.......
...#.......
...#...###.
.######.#..
....#..#...
....#......
.....#.....
.....#.....
...........
""")
full("ッ","""
...........
...........
...........
....#......
.#...#...#.
..#..#...#.
..#.....#..
........#..
.......#...
....###....
...........
""")
full("ト","""
...#.......
...#.......
...#.......
...##......
...#.##....
...#...##..
...#.....#.
...#.......
...#.......
...#.......
...........
""")
full("動","""
...##...#..
###.....#..
#####.#####
..#....#..#
#####..#..#
#.#.#..#..#
#####..#..#
..#....#..#
#####.#...#
..#...#...#
#####...##.
""")
full("詞","""
.##..######
..........#
####......#
.....####.#
.##.......#
.....####.#
.##..#..#.#
.....#..#.#
####.####.#
#..#......#
####....##.
""")
full("形","""
.......#..#
#######..#.
.#..#...#..
.#..#..#..#
.#..#....#.
#######.#..
.#..#..#..#
.#..#....#.
.#..#...#..
.#..#..#...
#...#.#....
""")

unit=100
fb=FontBuilder(1100,isTTF=True)
mapping={ord(c):'uni%04X'%ord(c) for c in design}
fb.setupGlyphOrder(['.notdef',*mapping.values()])
fb.setupCharacterMap(mapping)
glyphs={}
metrics={}
for ch,(pixels,width) in [(None,design['?']),*design.items()]:
    name=mapping[ord(ch)] if ch else '.notdef'
    if width!=11:
        assert width<=5,(ch,width)
        pixels={(x+(5-width)//2,y) for x,y in pixels}
        width=5
    pen=TTGlyphPen(None)
    for x,y in sorted(pixels):
        pen.moveTo((unit*x,unit*y))
        for dx,dy in [(0,1),(1,1),(1,0)]:
            pen.lineTo((unit*(x+dx),unit*(y+dy)))
        pen.closePath()
    glyphs[name]=pen.glyph()
    metrics[name]=((width+1)*unit,min((x for x,y in pixels),default=0)*unit)
fb.setupGlyf(glyphs)
fb.setupHorizontalMetrics(metrics)
fb.setupHorizontalHeader(ascent=850,descent=-250)
fb.setupNameTable({'familyName':'Koga Mono','styleName':'Regular','uniqueFontIdentifier':'KogaMono-Regular-1.0','fullName':'Koga Mono Regular','psName':'KogaMono-Regular'})
fb.setupOS2(sTypoAscender=850,sTypoDescender=-250,usWinAscent=1000,usWinDescent=250,sxHeight=500,sCapHeight=700)
fb.setupPost()
fb.setupMaxp()
fb.font.recalcTimestamp=False
fb.font['head'].created=fb.font['head'].modified=3800000000
fb.font.flavor='woff'
file=Path('public/koga-mono.woff')
fb.save(file)
assert all(c in TTFont(file).getBestCmap() for c in range(32,127))
print(len(mapping),'glyphs',file.stat().st_size,'bytes')
