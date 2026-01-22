/**
 * Module: module_289
 * Original ID: 289
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n, r, i, o, a, s, l, h, c, u) {

            this.x1 = e,
            this.y1 = t,
            this.z1 = n,
            this.x2 = r,
            this.y2 = i,
            this.z2 = o,
            this.x3 = a,
            this.y3 = s,
            this.z3 = l,
            this.x4 = h,
            this.y4 = c,
            this.z4 = u
        }
    toDxfString() {

        var e = "0\n3DFACE\n";
        return e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  `10\n ${
        this.x1
    }\n20\n ${
    this.y1
}\n30\n ${
this.z1
}\n`,
e  +=  `11\n ${
    this.x2
}\n21\n ${
this.y2
}\n31\n ${
this.z2
}\n`,
e  +=  `12\n ${
    this.x3
}\n22\n ${
this.y3
}\n32\n ${
this.z3
}\n`,
e + `13\n ${
    this.x4
}\n23\n ${
this.y4
}\n33\n ${
this.z4
}\n`
}
}
}
