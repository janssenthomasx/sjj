/**
 * Module: module_280
 * Original ID: 280
 */

function(e, t, n) {

    const r = n(281)
    ,
    i = n(282)
    ,
    o = n(283)
    ,
    a = n(284)
    ,
    s = n(285)
    ,
    l = n(286)
    ,
    h = n(287)
    ,
    c = n(288)
    ,
    u = n(289)
    ,
    p = n(290);
    class d {

        constructor() {

            this.layers = {
            },
        this.activeLayer = null,
        this.lineTypes = {
        },
    this.headers = {
    },
this.setUnits("Unitless");
for (let e = 0; e < d.LINE_TYPES.length; ++e)
this.addLineType(d.LINE_TYPES[e].name, d.LINE_TYPES[e].description, d.LINE_TYPES[e].elements);
for (let e = 0; e < d.LAYERS.length; ++e)
this.addLayer(d.LAYERS[e].name, d.LAYERS[e].colorNumber, d.LAYERS[e].lineTypeName);
this.setActiveLayer("0")
}
addLineType(e, t, n) {

    return this.lineTypes[e] = new r(e, t, n),
    this
}
addLayer(e, t, n) {

    return this.layers[e] = new i(e, t, n),
    this
}
setActiveLayer(e) {

    return this.activeLayer = this.layers[e],
    this
}
drawLine(e, t, n, r) {

    return this.activeLayer.addShape(new o(e, t, n, r)),
    this
}
drawPoint(e, t) {

    return this.activeLayer.addShape(new p(e, t)),
    this
}
drawRect(e, t, n, r) {

    return this.activeLayer.addShape(new o(e, t, n, t)),
    this.activeLayer.addShape(new o(e, r, n, r)),
    this.activeLayer.addShape(new o(e, t, e, r)),
    this.activeLayer.addShape(new o(n, t, n, r)),
    this
}
drawArc(e, t, n, r, i) {

    return this.activeLayer.addShape(new a(e, t, n, r, i)),
    this
}
drawCircle(e, t, n) {

    return this.activeLayer.addShape(new s(e, t, n)),
    this
}
drawText(e, t, n, r, i, o="left", a="baseline") {

    return this.activeLayer.addShape(new l(e, t, n, r, i, o, a)),
    this
}
drawPolyline(e, t=!1, n=0, r=0) {

    return this.activeLayer.addShape(new h(e, t, n, r)),
    this
}
drawPolyline3d(e) {

    return e.forEach(e=>{

        if (3  ! ==   e.length)
        throw "Require 3D coordinate"
    }
),
this.activeLayer.addShape(new c(e)),
this
}
setTrueColor(e) {

    return this.activeLayer.setTrueColor(e),
    this
}
drawFace(e, t, n, r, i, o, a, s, l, h, c, p) {

    return this.activeLayer.addShape(new u(e, t, n, r, i, o, a, s, l, h, c, p)),
    this
}
_getDxfLtypeTable() {

    let e = "0\nTABLE\n";
    for (var t in e  +=  "2\nLTYPE\n",
    this.lineTypes)
    e  +=  this.lineTypes[t].toDxfString();
    return e  +=  "0\nENDTAB\n",
    e
}
_getDxfLayerTable() {

    let e = "0\nTABLE\n";
    for (var t in e  +=  "2\nLAYER\n",
    this.layers)
    e  +=  this.layers[t].toDxfString();
    return e  +=  "0\nENDTAB\n",
    e
}
header(e, t) {

    return this.headers[e] = t,
    this
}
_getHeader(e, t) {

    let n = "9\n$" + e + "\n";
    for (var r of t)
    n  +=  `${
        r[0]
    }\n ${
    r[1]
}\n`;
return n
}
setUnits(e) {

    return void 0  ! ==   d.UNITS[e] ? d.UNITS[e] : d.UNITS.Unitless,
    this.header("INSUNITS", [[70, d.UNITS[e]]]),
    this
}
toDxfString() {

    let e = "";
    for (var t in e  +=  "0\nSECTION\n",
    e  +=  "2\nHEADER\n",
    this.headers)
    e  +=  this._getHeader(t, this.headers[t]);
    for (var n in e  +=  "0\nENDSEC\n",
    e  +=  "0\nSECTION\n",
    e  +=  "2\nTABLES\n",
    e  +=  this._getDxfLtypeTable(),
    e  +=  this._getDxfLayerTable(),
    e  +=  "0\nENDSEC\n",
    e  +=  "0\nSECTION\n",
    e  +=  "2\nENTITIES\n",
    this.layers)
    e  +=  this.layers[n].shapesToDxf();
    return e  +=  "0\nENDSEC\n",
    e  +=  "0\nEOF",
    e
}
}
d.ACI = {

    LAYER: 0,
    RED: 1,
    YELLOW: 2,
    GREEN: 3,
    CYAN: 4,
    BLUE: 5,
    MAGENTA: 6,
    WHITE: 7
},
d.LINE_TYPES = [{

        name: "CONTINUOUS",
        description: "______",
        elements: []
    },
{

    name: "DASHED",
    description: "_ _ _ ",
    elements: [5,
        -5]
},
{

    name: "DOTTED",
    description: ". . . ",
    elements: [0,
        -5]
}],
d.LAYERS = [{

        name: "0",
        colorNumber: d.ACI.WHITE,
        lineTypeName: "CONTINUOUS"
    }],
d.UNITS = {

    Unitless: 0,
    Inches: 1,
    Feet: 2,
    Miles: 3,
    Millimeters: 4,
    Centimeters: 5,
    Meters: 6,
    Kilometers: 7,
    Microinches: 8,
    Mils: 9,
    Yards: 10,
    Angstroms: 11,
    Nanometers: 12,
    Microns: 13,
    Decimeters: 14,
    Decameters: 15,
    Hectometers: 16,
    Gigameters: 17,
    "Astronomical units": 18,
    "Light years": 19,
    Parsecs: 20
},
e.exports = d
}
