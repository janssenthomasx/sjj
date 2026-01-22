/**
 * Module: module_281
 * Original ID: 281
 */

function(e, t) {

    e.exports = class {

        constructor(e, t, n) {

            this.name = e,
            this.description = t,
            this.elements = n
        }
    toDxfString() {

        let e = "0\nLTYPE\n";
        e  +=  "72\n65\n",
        e  +=  "70\n64\n",
        e  +=  `2\n ${
            this.name
        }\n`,
    e  +=  `3\n ${
        this.description
    }\n`,
e  +=  `73\n ${
    this.elements.length
}\n`,
e  +=  `40\n ${
    this.getElementsSum()
}\n`;
for (let t = 0; t < this.elements.length; ++t)
e  +=  `49\n ${
    this.elements[t]
}\n`;
return e
}
getElementsSum() {

    let e = 0;
    for (let t = 0; t < this.elements.length; ++t)
    e  +=  Math.abs(this.elements[t]);
    return e
}
}
}
