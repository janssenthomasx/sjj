/**
 * Module: RoofDrawingRegion
 * Original ID: 11420
 * Exports: RoofDrawingRegion
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.RoofDrawingRegion = void 0;
const n = o(97842),
r = o(24567),
a = o(1280),
s = o(1966),
l = o(69829);
class c extends r.Entity {

    constructor() {

        super(...arguments),
        this._roofId = ""
    }
needDump() {

    return !1
}
destroy() {

    super.destroy(),
    this.clearBuilder()
}
get roofId() {

    return this._roofId
}
set roofId(e) {

    this._roofId = e
}
get roof() {

    const e = this._roofId ? this._doc.getEntityById(this._roofId) : void 0;
    return e  &&  e instanceof s.NCustomizedParametricRoof ? e : void 0
}
get outerLoop() {

    var e;
    const t = null   == =  (e = this._sketchData)  ||  void 0   == =  e ? void 0 : e.faces[0];
    if (t) return t.toMathPolygon().getLoops()[0]
}
getBuilder() {

    return this._sketchBuilder  ||  (this._sketchBuilder = new a.RoofsDrawingSketch2dBuilder(this)),
    this._sketchBuilder
}
clearBuilder() {

    this._sketchBuilder = void 0
}
getSketch() {

    return this._sketchData  ||  (this._sketchData = {

        background: a.RoofsDrawingSketch2dBuilder.createSuperLargeBackground(),
        faces: [],
        guidelines: []
    }),
this._sketchData
}
setSketch(e) {

    this._sketchData = e
}
updateSketch(e) {

    this._sketchData = Object.assign({
    }, e)
}
initByRoof(e) {

    const {

        roomLoop: t
    } = e.parameters;
if (!t  ||  t.isEmpty()) return;
const o = l.Unit.ConvertToMeter("mm", 1),
i = t.getAllCurves().map((e => ({

    curve: e.clone().scale(o)
})));
t.isAnticlockwise()  ||  i.reverse();
const n = {

    outer: i,
    holes: [],
    topo: `-1_${
        a.RoofsDrawingSketch2dBuilder.RegionTopoTag
    }`
},
r = this.getBuilder();
r.addRegions([n]),
r.updateAppendix(),
this._roofId = e.id
}
isValid() {

    var e;
    return 1   == =  (null   == =  (e = this._sketchData)  ||  void 0   == =  e ? void 0 : e.faces.length)
}
}
i([(0, n.EntityField)()], c.prototype, "_sketchData", void 0),
i([(0, n.EntityField)()], c.prototype, "_roofId", void 0),
t.RoofDrawingRegion = c,
r.Entity.registerClass(HSConstants.ModelClass.RoofDrawingRegion, c)
}
