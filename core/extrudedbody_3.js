/**
 * Module: ExtrudedBody
 * Original ID: 82060
 * Exports: ExtrudedBody_IO, ExtrudedBody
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
t.ExtrudedBody_IO = t.ExtrudedBody = void 0;
const n = o(48961),
r = o(24567),
a = o(97842);
class s extends n.ParametricModel_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.snappingFaceKeys = e.snappingFaceKeys,
    r.hideFaceKeys = e.hideFaceKeys,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o),
    e.onParametersChanged(),
    t.snappingFaceKeys  &&  (e.snappingFaceKeys = t.snappingFaceKeys),
    t.hideFaceKeys  &&  (e.hideFaceKeys = t.hideFaceKeys)
}
}
t.ExtrudedBody_IO = s;
class l extends n.ParametricModel {

    constructor(e = "", t) {

        super(e, t),
        this.snappingFaceKeys = [],
        this.hideFaceKeys = [],
        this.parameters.points = [],
        this.snappingFaceKeys = [],
        this.hideFaceKeys = []
    }
initByParameters(e) {

    super.initByParameters(e),
    null  !=  e.points  &&  (this.parameters.points = e.points),
    null  !=  e.direction  &&  (this.parameters.direction = e.direction)
}
onParametersChanged() {

    const e = this.parameters;
    if (e.materialData  &&  (this.setMaterial("originalface", e.materialData), this.setMaterial("extrudedface", e.materialData), this.parameters.points))
    for (let t = 0; t < this.parameters.points.length; ++t) this.setMaterial("sideface" + t, e.materialData);
    if (e.materialDatas)
    for (const t of Object.keys(e.materialDatas)) this.setMaterial(t, e.materialDatas[t])
}
addSnappingFaceKey(e) {

    this.snappingFaceKeys.push(e)
}
addHideFaceKey(e) {

    this.hideFaceKeys.push(e)
}
getIO() {

    return s.instance()
}
}
i([(0, a.EntityField)()], l.prototype, "parameters", void 0),
t.ExtrudedBody = l,
r.Entity.registerClass(HSConstants.ModelClass.NgParametricExtrudedBody, l)
}
