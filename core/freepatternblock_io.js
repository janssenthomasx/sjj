/**
 * Module: FreePatternBlock_IO
 * Original ID: 68073
 * Exports: FreePatternBlock, FreePatternBlock_IO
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
t.FreePatternBlock = t.FreePatternBlock_IO = void 0;
const n = o(3499),
r = o(24567),
a = o(97842);
class s extends n.PatternBlock_IO {

    static instance() {

        return s._FreePatternBlock_IO_instance  ||  (s._FreePatternBlock_IO_instance = new s),
        s._FreePatternBlock_IO_instance
    }
get savePatternEntity() {

    return !1
}
dump(e, t, o = !0, i = {
}) {

const n = super.dump(e, void 0, o, i),
r = n[0];
return r.rotationAngle = e.rotationAngle,
r.pattern = e.pattern.id,
t  &&  t(n, e),
n
}
load(e, t, o = {
}) {

super.load(e, t, o),
e.rotationAngle = t.rotationAngle
}
}
t.FreePatternBlock_IO = s;
class l extends n.PatternBlock {

    constructor(e = "", t) {

        super(e, t),
        this._rotation = 0,
        this.rotation = 0,
        this._rotation = 0
    }
get rotationAngle() {

    return this.rotation
}
set rotationAngle(e) {

    this.rotation = e
}
rotate(e, t, o) {

    this.rotation = this._rotation + e;
    const i = HSCore.Util.AffineTransform.getRotateInstance(e, t, o);
    this.transform(i)
}
getIO() {

    return s.instance()
}
static create(e) {

    const t = new l;
    return t.points = e.map((e => ({

        x: e.x,
        y: e.y
    }))),
t.originPoints = e.map((e => ({

    x: e.x,
    y: e.y
}))),
t._rotation = 0,
t
}
setMaterial(e, t = !1) {

    e  &&  (this.material  &&  e.equals(this.material)  ||  (this.transact(), this._originalMaterial  &&  !t  ||  (this.originalMaterial = e), this.material = e.clone()))
}
getPattern() {

    return this.pattern
}
copyFrom(e) {

    super.copyFrom(e),
    this._rotation = e.rotationAngle
}
clone() {

    const e = new l;
    return e.copyFrom(this),
    e
}
}
i([(0, a.EntityField)({

        prefix: "_"
    })], l.prototype, "rotation", void 0),
t.FreePatternBlock = l,
r.Entity.registerClass(HSConstants.ModelClass.FreePatternBlock, l)
}
