/**
 * Module: module_282
 * Original ID: 282
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n) {

            this.name = e,
            this.colorNumber = t,
            this.lineTypeName = n,
            this.shapes = [],
            this.trueColor = -1
        }
    toDxfString() {

        let e = "0\nLAYER\n";
        return e  +=  "70\n64\n",
        e  +=  `2\n ${
            this.name
        }\n`,
    -1  ! ==   this.trueColor ? e  +=  `420\n ${
        this.trueColor
    }\n` : e  +=  `62\n ${
    this.colorNumber
}\n`,
e  +=  `6\n ${
    this.lineTypeName
}\n`,
e
}
setTrueColor(e) {

    this.trueColor = e
}
addShape(e) {

    this.shapes.push(e),
    e.layer = this
}
getShapes() {

    return this.shapes
}
shapesToDxf() {

    let e = "";
    for (let t = 0; t < this.shapes.length; ++t)
    e  +=  this.shapes[t].toDxfString();
    return e
}
}
}
