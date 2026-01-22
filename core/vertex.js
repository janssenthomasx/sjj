/**
 * Module: Vertex
 * Original ID: 17135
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
const n = o(99338),
r = o(59145),
a = o(97842);
var s;
! function (e) {

    e.T = "T",
    e.freeMove = "freeMove",
    e.other = "other"
}(s  ||  (s = {
})),
t.VertexMoveTypeEnum = s;
class l extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const n = e;
        n.__x = t.x,
        n.__y = t.y,
        n.__z = t.z
    }
}

function c() {

    return (e, t) => {

        const o = {

            validate(e) {

                return this._validateInput(t, e)
            }
    };
return (0, a.EntityField)(o)(e, t)
}
}
t.Vertex_IO = l;
class d extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__x = 0,
        this.__y = 0,
        this.__z = 0
    }
static create(e = 0, t = 0, o = 0) {

    const i = new d;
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
s = !(0, r.nearlyEquals)(this.__y, t),
l = !(0, r.nearlyEquals)(this.__z, o);
return !(n  ||  s  ||  l)  ||  (Math.abs(e) > HSConstants.Constants.Max_Vertex_Value  ||  Math.abs(t) > HSConstants.Constants.Max_Vertex_Value ? (log.error(`${
    this.tag
}: set values (${
e
}, ${
t
}, ${
o
}) out of range.`, "HSCore.Data.Error"), !1) : (n  &&  (this.x = e), s  &&  (this.y = t), l  &&  (this.z = o), i  &&  this.dirtyGeometry(), !0))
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
getIO() {

    return l.instance()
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
i([c()], d.prototype, "x", void 0),
i([c()], d.prototype, "y", void 0),
i([c()], d.prototype, "z", void 0),
t.Vertex = d,
n.Entity.registerClass(HSConstants.ModelClass.NgVertex, d)
}
