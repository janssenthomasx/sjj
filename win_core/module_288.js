/**
 * Module: module_288
 * Original ID: 288
 */

function(e, t) {

    e.exports = class {

        constructor(e) {

            this.points = e
        }
    toDxfString() {

        let e = "0\nPOLYLINE\n";
        e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  "66\n1\n70\n8\n";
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
}\n30\n ${
this.points[t][2]
}\n`;
return e  +=  "0\nSEQEND\n",
e
}
}
}
