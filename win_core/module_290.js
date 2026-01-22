/**
 * Module: module_290
 * Original ID: 290
 */

function(e, t) {

    e.exports = class {

        constructor(e, t) {

            this.x = e,
            this.y = t
        }
    toDxfString() {

        var e = "0\nPOINT\n";
        return e  +=  `8\n ${
            this.layer.name
        }\n`,
    e + `10\n ${
        this.x
    }\n20\n ${
    this.y
}\n30\n0\n`
}
}
}
