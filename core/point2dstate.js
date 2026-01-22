/**
 * Module: Point2DState
 * Original ID: 98737
 * Exports: Point2DState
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
t.Point2DState = void 0;
const n = o(18439),
r = o(24567);
class a extends n.State {

    constructor(e = "", t) {

        super(e, t)
    }
init(e, t) {

    this.dispatchValueChanging(this, this),
    this.localId = e.localId,
    this.name = e._des,
    this.isEditable = e.isEditable,
    ["x",
        "y"].forEach((o => {

        const i = t[e.value[o]];
        this["__" + o] = i, this._bindChildState(i)
    })),
this.dispatchValueChanged(this, this)
}
verify() {

    return this.id  &&  this.__persistable  &&  this.__x.verify  &&  this.__x.verify()  &&  this.__y.verify  &&  this.__y.verify()
}
verifyBeforeDump() {

    return this.verify()
}
dump(e, t = {
}) {

let o = super.dump(e, t);
const i = o[0];
return i.x = this.__x.id,
i.y = this.__y.id,
["x",
    "y"].forEach((e => {

    const i = this["__" + e];
    if (!i) return;
    const r = n.State.dumpState(i, t);
    o = o.concat(r)
})),
e  &&  e(o, this),
o
}
load(e, t = {
}) {

super.load(e, t),
["x",
    "y"].forEach((o => {

    const i = e[o],
    r = n.State.loadFromDumpById(i, t);
    r  &&  (this["__" + o] = r, this._bindChildState(r))
}))
}
}
a.Class = HSConstants.ModelClass.Point2DState,
i([(0, n.StateField)(n.State, {

        validate(e) {

            return this.validateNumberInput("x", e)
        }
})], a.prototype, "x", void 0),
i([(0, n.StateField)(n.State, {

        validate(e) {

            return this.validateNumberInput("y", e)
        }
})], a.prototype, "y", void 0),
t.Point2DState = a,
n.State.registerClass(a.Class, a),
r.Entity.registerClass(a.Class, a)
}
