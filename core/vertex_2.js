/**
 * Module: Vertex
 * Original ID: 386
 * Exports: Vertex_IO, VertexMoveTypeEnum, Vertex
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
t.Vertex_IO = t.VertexMoveTypeEnum = t.Vertex = void 0;
const n = o(24567),
r = o(59145),
a = o(97842),
s = o(55256);
var l;
! function (e) {

    e.T = "T",
    e.freeMove = "freeMove",
    e.other = "other"
}(l  ||  (l = {
})),
t.VertexMoveTypeEnum = l;
class c extends n.Entity_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.x = e.x,
    r.y = e.y,
    r.z = e.z,
    t  &&  t(n, e),
    n
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__x = t.x,
    i.__y = t.y,
    i.__z = t.z
}
}

function d() {

    return (e, t) => {

        const o = {

            validate(e) {

                return this._validateInput(t, e)
            }
    };
return (0, a.EntityField)(o)(e, t)
}
}
t.Vertex_IO = c;
class h extends n.Entity {

    constructor(e = "", t) {

        super(e, t),
        this.__x = 0,
        this.__y = 0,
        this.__z = 0,
        this._onDrag = !1
    }
static create(e = 0, t = 0, o = 0) {

    const i = new h;
    return i.__x = Number(e),
    i.__y = Number(t),
    i.__z = Number(o),
    i
}
get parents() {

    return this._parents
}
set(e, t, o = this.z, i = !0) {

    if (![e, t, o].every(a.isValidNumber)) return log.error(`${
        this.tag
    }: set invalid values (${
    e
}, ${
t
}, ${
o
}).`, "HSCore.Data.Error"),
!1;
const n = !(0, r.nearlyEquals)(this.__x, e),
l = !(0, r.nearlyEquals)(this.__y, t),
c = !(0, r.nearlyEquals)(this.__z, o);
return !(n  ||  l  ||  c)  ||  (Math.abs(e) > HSConstants.Constants.Max_Vertex_Value  ||  Math.abs(t) > HSConstants.Constants.Max_Vertex_Value ? (log.error(`${
    this.tag
}: set values (${
e
}, ${
t
}, ${
o
}) out of range.`, "HSCore.Data.Error"), !1) : (n  &&  (this.x = e), l  &&  (this.y = t), c  &&  (this.z = o), i  &&  this.dirtyGeometry(), Object.values(this.parents).forEach((e => {

e.curve.isLine3d()  &&  (e.curve = new s.Line3d(e.from, e.to))
})), !0))
}
get onDrag() {

    return this._onDrag
}
set onDrag(e) {

    this._onDrag = e
}
get geometry() {

    return {

        x: this.__x,
        y: this.__y,
        z: this.__z
    }
}
_validateInput(e, t) {

    return (0, a.isValidNumber)(t) ? !(["x", "y"].includes(e)  &&  Math.abs(t) > HSConstants.Constants.Max_Vertex_Value  &&  (log.error(`${
        this.tag
    }: input value for ${
    e
} out of range.`, "HSCore.Data.Error"), 1)) : (log.error(`${
this.tag
}: invalid value for ${
e
}.`, "HSCore.Data.Error"), !1)
}
offset(e, t, o = 0) {

    if (0  ! ==   e  ||  0  ! ==   t  ||  0  ! ==   o) {

        const i = this.__x + e,
        n = this.__y + t,
        r = this.__z + o;
        this.set(i, n, r)
    }
}
mirror(e, t) {

    let o = this.x,
    i = this.y;
    const n = this.z;
    t ? o = e - this.x : i = e - this.y,
    this.set(o, i, n)
}
getIO() {

    return c.instance()
}
verify() {

    return [this.__x,
        this.__y,
        this.__z].every(a.isValidNumber) ? Math.abs(this.__x) > HSConstants.Constants.Max_Vertex_Value  ||  Math.abs(this.__y) > HSConstants.Constants.Max_Vertex_Value ? (log.error(`${
        this.tag
    }: xy (${
    this.__x
}, ${
this.__y
}) out of range.`, "HSCore.Verify.Error", !0), !1) : super.verify() : (log.error(`${
this.tag
}: invalid xyz (${
this.__x
}, ${
this.__y
}, ${
this.__z
}).`, "HSCore.Verify.Error", !0), !1)
}
}
i([d()], h.prototype, "x", void 0),
i([d()], h.prototype, "y", void 0),
i([d()], h.prototype, "z", void 0),
t.Vertex = h,
n.Entity.registerClass(HSConstants.ModelClass.NgVertex, h)
}
