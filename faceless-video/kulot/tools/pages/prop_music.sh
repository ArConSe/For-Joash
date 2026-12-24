M="    a.music(0, s(KS[3]), .08 * m); a.music(s(KS[3]), s(KS[4]), .06 * m); a.music(s(KS[4]), s('l1'), .07 * m); a.music(s('l1'), s(KS[-3]), .05 * m); a.music(s(KS[-3]), TOTAL, .08 * m)"
c(){ (cd ~/cuts; python3 mkcn.py $1 "$M
$2"); }
