/**
 * Module: Arc2DState
 * Original ID: 12399
 * Exports: Arc2DState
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
t.Arc2DState = void 0;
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
        "y",
        "centerAngle"].forEach((o => {

        const i = t[e.value[o]];
        this["__" + o] = i, this._bindChildState(i)
    })),
this.dispatchValueChanged(this, this)
}
getDiscretePoints(e, t) {

    const o = [],
    i = {

        x: e.x,
        y: e.y
    },
n = {

    x: t.x,
    y: t.y
},
r = this.x,
a = this.y,
s = this.centerAngle * Math.PI / 180;
i.x  -=  r,
i.y  -=  a,
n.x  -=  r,
n.y  -=  a;
const l = Math.sqrt(i.x * i.x + i.y * i.y),
c = Math.atan2(i.y, i.x),
d = 2 * Math.acos(1 - .001 / l),
h = Math.floor(Math.abs(s) / d) + 2,
u = s / h;
for (let e = h - 1; e > 0; --e) o.push({

    x: l * Math.cos(c + e * u) + r,
    y: l * Math.sin(c + e * u) + a
});
return o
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
i.centerAngle = this.__centerAngle.id,
["x",
    "y",
    "centerAngle"].forEach((e => {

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
    "y",
    "centerAngle"].forEach((o => {

    const i = e[o],
    r = n.State.loadFromDumpById(i, t);
    r  &&  (this["__" + o] = r, this._bindChildState(r))
}))
}
}
a.Class = HSConstants.ModelClass.Arc2DState,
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
i([(0, n.StateField)(n.State, {

        validate(e) {

            return this.validateNumberInput("centerAngle", e)
        }
})], a.prototype, "centerAngle", void 0),
t.Arc2DState = a,
n.State.registerClass(a.Class, a),
r.Entity.registerClass(a.Class, a)
}
