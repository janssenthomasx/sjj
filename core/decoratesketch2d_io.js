/**
 * Module: DecorateSketch2d_IO
 * Original ID: 84202
 * Exports: DecorateSketch2d, DecorateSketch2d_IO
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
t.DecorateSketch2d = t.DecorateSketch2d_IO = void 0;
const n = o(46583),
r = o(81346),
a = o(24567),
s = o(97842);
class l extends n.Sketch2d_IO {

    static instance() {

        return l._DecorateSketch2d_IO_instance  ||  (l._DecorateSketch2d_IO_instance = new l),
        l._DecorateSketch2d_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.extrusionValueMap = e._extrusionValueMap.toJSON(),
e.convert3dMatrix  &&  (r.convert3dMatrix = {

    elements: [...e.convert3dMatrix.elements]
}),
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e._extrusionValueMap = (e => {

    const t = new Map;
    return e.forEach((e => {

        const i = o.idGenerator  &&  o.idMap  &&  o.idMap.size ? o.idMap.get(e[0]) : e[0];
        t.set(i, e[1])
    })), t
})(t.extrusionValueMap  ||  t._extrusionValueMap),
e.convert3dMatrix = new THREE.Matrix4;
const i = t.convert3dMatrix  &&  t.convert3dMatrix.elements  ||  t.convert3dMatrix;
i  &&  e.convert3dMatrix.fromArray(i)
}
}
t.DecorateSketch2d_IO = l;
class c extends r.Sketch2dBuilder {

    copyFaceProps(e, t) {

        super.copyFaceProps(e, t);
        const o = this.sketch2d._extrusionValueMap;
        if (o.has(e.id)) {

            const i = o.get(e.id);
            o.set(t.id, i)
        }
}
}
class d extends n.Sketch2d {

    constructor(e = "", t) {

        super(e, t),
        this._extrusionValueMap = new Map,
        this.convert3dMatrix = new THREE.Matrix4
    }
_processFieldChanged(e) {

    ["background",
        "faces"].includes(e)  &&  (this._boundDirty = !0)
}
getIO() {

    return l.instance()
}
getExtrusionValue(e) {

    return this._extrusionValueMap.get(e)  ||  0
}
createBuilder() {

    return new c(this)
}
setExtrusionValue(e, t) {

    for (const o of this.faces) o.id   == =  e  &&  (this._extrusionValueMap.set(e, t), o.dirty(void 0), this.dirtyGeometry())
}
copyFace(e, t, o) {

    const i = super.copyFace(e, t, o);
    for (const e of this._extrusionValueMap.keys())
    if (e   == =  t.id) {

        const t = this._extrusionValueMap.get(e);
        t  &&  this._extrusionValueMap.set(i.id, t);
        break
    }
return i
}
}
i([(0, s.EntityField)({

        binaryEqual: (e, t) => !1
    })], d.prototype, "convert3dMatrix", void 0),
t.DecorateSketch2d = d,
a.Entity.registerClass(HSConstants.ModelClass.DecorateSketch2d, d)
}
