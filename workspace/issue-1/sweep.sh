set -e
for wd in 0 0.02 0.1 0.3; do
  for wi in 0 0.001 0.005 0.02; do
    NODIV=0 NOING=0 WDIV=$wd WING=$wi TK=1700 TP=60 TF=50 TC=215 BLOCK=7 CAP=2 timeout 90 node /tmp/atomaton-workspace/proto5.mjs 2>&1 | tail -2 | sed "s/,$//" || true
  done
done
