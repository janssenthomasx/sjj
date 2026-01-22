/**
 * Module: module_284
 * Original ID: 284
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n, r, i) {

            this.x1 = e,
            this.y1 = t,
            this.r = n,
            this.startAngle = r,
            this.endAngle = i
        }
    toDxfString() {

        var e = "0\nARC\n";
        return e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  `10\n ${
        this.x1
    }\n20\n ${
    this.y1
}\n30\n0\n`,
e + `40\n ${
    this.r
}\n50\n ${
this.startAngle
}\n51\n ${
this.endAngle
}\n`
}
}
}
