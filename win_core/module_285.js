/**
 * Module: module_285
 * Original ID: 285
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n) {

            this.x1 = e,
            this.y1 = t,
            this.r = n
        }
    toDxfString() {

        var e = "0\nCIRCLE\n";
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
}\n`
}
}
}
