/**
 * Module: module_283
 * Original ID: 283
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n, r) {

            this.x1 = e,
            this.y1 = t,
            this.x2 = n,
            this.y2 = r
        }
    toDxfString() {

        var e = "0\nLINE\n";
        return e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  `10\n ${
        this.x1
    }\n20\n ${
    this.y1
}\n30\n0\n`,
e + `11\n ${
    this.x2
}\n21\n ${
this.y2
}\n31\n0\n`
}
}
}
