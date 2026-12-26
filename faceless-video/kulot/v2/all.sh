# all.sh N N ... : build and finish each
for n in $@; do [ -f ~/ep$n/v2done ] && continue; echo "== $n $(date +%H:%M)"; bash ~/v2/build.sh $n && bash ~/v2/finish2.sh $n && touch ~/ep$n/v2done; done
