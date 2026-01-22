/**
 * Module: module_286
 * Original ID: 286
 */

function(e, t) {

    const n = ["left",
        "center",
        "right"]
    ,
    r = ["baseline",
        "bottom",
        "middle",
        "top"];
    e.exports = class {

        constructor(e, t, n, r, i, o="left", a="baseline") {

            this.x1 = e,
            this.y1 = t,
            this.height = n,
            this.rotation = r,
            this.value = i,
            this.hAlign = o,
            this.vAlign = a
        }
    toDxfString() {

        let e = "0\nTEXT\n";
        return e  +=  `8\n ${
            this.layer.name
        }\n`,
    e  +=  `1\n ${
        this.value
    }\n`,
e  +=  `10\n ${
    this.x1
}\n20\n ${
this.y1
}\n30\n0\n`,
e  +=  `40\n ${
    this.height
}\n50\n ${
this.rotation
}\n`,
(n.includes(this.hAlign, 1)  ||  r.includes(this.vAlign, 1))  &&  (e  +=  `11\n ${
    this.x1
}\n21\n ${
this.y1
}\n31\n0\n`,
e  +=  `72\n ${
    Math.max(n.indexOf(this.hAlign), 0)
}\n`,
e  +=  `73\n ${
    Math.max(r.indexOf(this.vAlign), 0)
}\n`),
e
}
}
}
