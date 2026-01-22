/**
 * Module: RoofsDrawing
 * Original ID: 41685
 * Exports: RoofsDrawing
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
t.RoofsDrawing = void 0;
const n = o(97842),
r = o(24567),
a = o(91131),
s = o(11420),
l = o(1280),
c = o(55256);
class d extends r.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    var n;
    const r = super.dump(e, void 0, o, i),
    a = r[0];
    return (null   == =  (n = e.bkgSketchData)  ||  void 0   == =  n ? void 0 : n.guidelines.length)  &&  (a.gls = e.bkgSketchData.guidelines.map((e => {

        const t = e;
        return {

            c: t.curve.dump(),
            f: t.fromAnchor,
            e: t.endAnchor,
            t: t.type
        }
}))),
r
}
load(e, t, o) {

    if (super.load(e, t, o), t.gls) {

        const o = t.gls.map((e => a.ExtraordinaryGuideline.create(c.Loader.load(e.c), e.f, e.e, e.t))),
        i = {

            background: l.RoofsDrawingSketch2dBuilder.createSuperLargeBackground(),
            faces: [],
            guidelines: o
        };
    r.Entity_IO.setEntityFields(e, {

        bkgSketchData: i
    })
}
}
}
class h extends r.Entity {

    getIO() {

        return d.instance()
    }
destroy() {

    super.destroy(),
    this.clearBuilder()
}
getBuilder() {

    return this._bkgSketchBuilder  ||  (this._bkgSketchBuilder = new l.RoofsDrawingSketch2dBuilder(this)),
    this._bkgSketchBuilder
}
clearBuilder() {

    this._bkgSketchBuilder = void 0
}
get drawingRegions() {

    return Object.values(this._children).filter((e => e instanceof s.RoofDrawingRegion))
}
getSketch() {

    return this.bkgSketchData  ||  (this.bkgSketchData = {

        background: l.RoofsDrawingSketch2dBuilder.createSuperLargeBackground(),
        faces: [],
        guidelines: []
    }),
this.bkgSketchData
}
setSketch(e) {

    this.bkgSketchData = e
}
updateSketch(e) {

    this.bkgSketchData = Object.assign({
    }, e)
}
getDrawingRegionByRoofId(e) {

    return this.drawingRegions.find((t => t.roofId   == =  e))
}
initDrawingRegionsByRoofs(e) {

    e.forEach((e => {

        const t = new s.RoofDrawingRegion;
        t.initByRoof(e), t.isValid()  &&  this.addChild(t)
    }))
}
isValid() {

    var e;
    return !!(null   == =  (e = this.bkgSketchData)  ||  void 0   == =  e ? void 0 : e.guidelines.length)
}
}
i([(0, n.EntityField)()], h.prototype, "bkgSketchData", void 0),
t.RoofsDrawing = h,
r.Entity.registerClass(HSConstants.ModelClass.RoofsDrawing, h)
}
