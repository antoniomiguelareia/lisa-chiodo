// Starting layouts. The poses are António's (2026-12-16), with the corners and joins tidied.
window.POSES = {
 "desktop": {
  "w": 1440,
  "h": 900,
  "bg": "#ff5314",
  "line": 0,
  "bust": { "x": 653.8, "y": 43.0, "r": -178.8, "s": 0.44 },
  "elbow": { "x": 562.5, "y": 186.5 },
  "hand": { "x": 528.2, "y": 226.3, "r": 167.6, "s": 0.52, "flip": false },
  "waist": { "x": 49.5, "y": 40.9 },
  "hip": { "x": 36.7, "y": 830.6 },
  "kneeA": { "x": 641.5, "y": 826.0 },
  "bootA": { "x": 1243.4, "y": 823.5, "r": -90, "s": 0.33, "flip": false },
  "kneeB": { "x": 1144.4, "y": 818.1 },
  "bootB": { "x": 1156.1, "y": 187.0, "r": 138.5, "s": 0.31, "flip": false },
  "arm": {
   "w": [
    48,
    60,
    58
   ]
  },
  "torso": {
   "w": [
    118,
    104,
    108
   ],
   "corner": 1
  },
  "legA": {
   "w": [
    130,
    118,
    135
   ],
   "words": [
    "LISA ",
    "CHIODO"
   ],
   "size": 1,
   "flip": false
  },
  "legB": {
   "w": [
    120,
    105,
    106
   ],
   "words": [
    "",
    ""
   ],
   "size": 1,
   "flip": false
  },
  "squareHip": true,
  "blocks": {
   "logo": { "x": 290.0, "y": 150.0, "w": 300, "h": 90, "r": 0, "on": false, "front": false },
   "menu": { "x": 1327.0, "y": 376.0, "w": 202, "h": 352, "r": 0, "on": true, "front": false },
   "intro": { "x": 1341.0, "y": 89.0, "w": 174, "h": 130, "r": 0, "on": true, "front": false },
   "grammy": { "x": 316, "y": 146.0, "w": 400, "h": 76, "r": 0, "on": true, "front": false },
   "social": { "x": 172.0, "y": 254.0, "w": 112, "h": 96, "r": 0, "on": true, "front": false },
   "list": { "x": 1327.0, "y": 610.0, "w": 202, "h": 52, "r": 0, "on": true, "front": false },
   "window": { "x": 597.0, "y": 552.0, "w": 966, "h": 404, "r": 0, "on": true, "front": false }
  },
  "grit": 1,
  "rev": 7,
  "ink": "#000000"
 },
 "phone": {
  "w": 390,
  "h": 844,
  "bg": "#ff5314",
  "line": 0,
  "bust": { "x": 122, "y": 128, "r": 0, "s": 0.145 },
  "elbow": { "x": 185, "y": 105 },
  "hand": { "x": 236, "y": 82, "r": -22, "s": 0.23, "flip": false },
  "waist": { "x": 122, "y": 152 },
  "hip": { "x": 118, "y": 180 },
  "kneeA": { "x": 358, "y": 226 },
  "bootA": { "x": 324, "y": 742, "r": 0, "s": 0.125, "flip": false },
  "kneeB": { "x": 28, "y": 262 },
  "bootB": { "x": 40, "y": 742, "r": -42, "s": 0.125, "flip": false },
  "arm": {
   "w": [
    20,
    24,
    24
   ]
  },
  "torso": {
   "w": [
    38,
    42,
    46
   ]
  },
  "legA": {
   "w": [
    48,
    40,
    52
   ],
   "words": [
    "",
    ""
   ],
   "size": 1,
   "flip": false
  },
  "legB": {
   "w": [
    48,
    36,
    44
   ],
   "words": [
    "",
    ""
   ],
   "size": 1,
   "flip": false
  },
  "blocks": {
   "logo": { "x": 276.0, "y": 138.0, "w": 190, "h": 46, "r": 0, "on": true, "front": false },
   "menu": { "x": 180.0, "y": 608.0, "w": 196, "h": 212, "r": 0, "on": true, "front": false },
   "intro": { "x": 290.0, "y": 42.0, "w": 150, "h": 60, "r": 0, "on": false, "front": false },
   "grammy": { "x": 195, "y": 798, "w": 166, "h": 56, "r": 0, "on": true, "front": false },
   "social": { "x": 150.0, "y": 760.0, "w": 100, "h": 60, "r": 0, "on": false, "front": false },
   "list": { "x": 177.0, "y": 742.0, "w": 214, "h": 32, "r": 0, "on": true, "front": false },
   "window": { "x": 184.0, "y": 504, "w": 254, "h": 512, "r": 0, "on": true, "front": false },
   "home": { "x": 184, "y": 384, "w": 254, "h": 216, "r": 0, "on": true, "front": false }
  },
  "grit": 1,
  "rev": 7,
  "ink": "#000000"
 }
};
window.SAVED = {"desktop":{"w":1440,"h":900,"bg":"#ff5314","line":0,"bust":{"x":614.7723413379074,"y":34.04631217838767,"r":-173,"s":0.475},"elbow":{"x":560.3339408233275,"y":201.2571826758147},"hand":{"x":544.7903730703259,"y":253.27201972555747,"r":172,"s":0.52,"flip":false},"waist":{"x":49.5,"y":40.9},"hip":{"x":26.18810034305317,"y":846.1676457975987},"kneeA":{"x":603.7025085763294,"y":823.3756432246998},"bootA":{"x":1243.9644296740994,"y":828.2759433962264,"r":-90,"s":0.33,"flip":false},"kneeB":{"x":1150.2420883361924,"y":922.5098413379073},"bootB":{"x":1142.6598198970837,"y":181.67409948542021,"r":138.5,"s":0.31,"flip":false},"arm":{"w":[48,60,58]},"torso":{"w":[118,104,108],"corner":1},"legA":{"w":[130,118,135],"words":["LISA ","CHIODO"],"size":1.16,"flip":false},"legB":{"w":[120,105,106],"words":["",""],"size":0.98,"flip":false},"squareHip":true,"blocks":{"logo":{"x":290,"y":150,"w":300,"h":90,"r":0,"on":false,"front":false},"menu":{"x":1319.8216877278091,"y":393.69107877492473,"w":205.13572041166367,"h":304.0234777015438,"r":0,"on":true,"front":false},"intro":{"x":1342.6884648370499,"y":84.8608490566038,"w":174,"h":130,"r":0,"on":true,"front":false},"grammy":{"x":316,"y":146,"w":400,"h":76,"r":0,"on":true,"front":false},"social":{"x":172,"y":254,"w":112,"h":96,"r":0,"on":true,"front":false},"list":{"x":1320.183426243568,"y":599.5701114922813,"w":202,"h":52,"r":0,"on":true,"front":false},"window":{"x":597,"y":552.1495497427102,"w":966,"h":404,"r":0,"on":true,"front":false,"pts":[[118.73824337613871,349.99035162950264],[1072.254800032502,351.22534305317333],[1077.2218170158253,743.3167237951914],[107.83923120124204,756.4439888626621],[609.8252282251717,744.8921487817569]]}},"ink":"#000000","rev":7,"ground":"gritty","box":"black","solid":"filled","links":"icons","motion":"shimmer"},"phone":{"w":390,"h":844,"bg":"#ff5314","line":0,"bust":{"x":122,"y":128,"r":0,"s":0.145},"elbow":{"x":185,"y":105},"hand":{"x":236,"y":82,"r":-22,"s":0.23,"flip":false},"waist":{"x":122,"y":152},"hip":{"x":118,"y":180},"kneeA":{"x":358,"y":226},"bootA":{"x":324,"y":742,"r":0,"s":0.125,"flip":false},"kneeB":{"x":28,"y":262},"bootB":{"x":40,"y":742,"r":-42,"s":0.125,"flip":false},"arm":{"w":[20,24,24]},"torso":{"w":[38,42,46]},"legA":{"w":[48,40,52],"words":["",""],"size":1,"flip":false},"legB":{"w":[48,36,44],"words":["",""],"size":1,"flip":false},"blocks":{"logo":{"x":276,"y":138,"w":190,"h":46,"r":0,"on":true,"front":false},"menu":{"x":180.09409472467487,"y":608,"w":196,"h":212,"r":0,"on":true,"front":false},"intro":{"x":290,"y":42,"w":150,"h":60,"r":0,"on":false,"front":false},"grammy":{"x":193.21884932307043,"y":783.0312821488959,"w":166,"h":56,"r":0,"on":true,"front":false},"social":{"x":150,"y":760,"w":100,"h":60,"r":0,"on":false,"front":false},"list":{"x":177,"y":742,"w":214,"h":32,"r":0,"on":true,"front":false},"window":{"x":184,"y":504,"w":254,"h":512,"r":0,"on":true,"front":false,"pts":[[55.40465756102707,275.0867718593393],[321.10838289813523,252.8299944105484],[287.34896748560993,735.7519706318244],[70.77853171305007,737.1868984018498]]},"home":{"x":184,"y":384,"w":254,"h":216,"r":0,"on":true,"front":false}},"ink":"#000000","rev":7,"ground":"gritty","box":"black","solid":"filled","links":"icons","motion":"shimmer"}};
