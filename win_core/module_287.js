/**
 * Module: module_287
 * Original ID: 287
 */

function(e, t) {

    e.exports = class {

        constructor(e, t=!1, n=0, r=0) {

            this.points = e,
            this.closed = t,
            this.startWidth = n,
            this.endWidth = r
        }
    toDxfString() {

        let e = "0\nPOLYLINE\n";
        e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  `66\n1\n70\n ${
        this.closed ? 1 : 0
    }\n`,
0   == =  this.startWidth  &&  0   == =  this.endWidth  ||  (e  +=  `40\n ${
    this.startWidth
}\n41\n ${
this.endWidth
}\n`);
for (let t = 0; t < this.points.length; ++t)
e  +=  "0\nVERTEX\n",
e  +=  `8\n ${
    this.layer.name
}\n`,
e  +=  "70\n0\n",
e  +=  `10\n ${
    this.points[t][0]
}\n20\n ${
this.points[t][1]
}\n`,
void 0  ! ==   this.points[t][2]  &&  (e  +=  `42\n ${
    this.points[t][2]
}\n`);
return e  +=  "0\nSEQEND\n",
e
}
}
}
