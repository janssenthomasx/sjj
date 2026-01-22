/**
 * Module: module_560778
 * Original ID: 560778
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.calculateIOU = void 0,
t.buildBBoxFromSize = function(e, t = l) {

    const [n,
        o,
        r] = e;
    return d.set(-n / 2, -o / 2, 0),
    u.set(n / 2, o / 2, r),
    t.set(d, u)
},
t.transformBBox = function(e, t, n = l) {

    return e.clone().applyMatrix4(t)
},
t.createHSBox3 = function(e, t, n) {

    e = Array.isArray(e) ? e : [e.x,
        e.y,
        e.z],
    t = Array.isArray(t) ? t : [t.x,
        t.y,
        t.z];
    const o = h(e, t, n),
    r = new s.Box3(o);
    return r
},
t.transformHSBox = function(e, t) {

    const {

        min: n,
        max: o
    } = e,
r = h(n.toArray3(), o.toArray3(), t);
return e.setFromPoints(r),
e
},
t.viewToModelBox = function(e, t) {

    return t.min.x = e.min.x,
    t.min.y = -e.max.z,
    t.min.z = e.min.y,
    t.max.x = e.max.x,
    t.max.y = -e.min.z,
    t.max.z = e.max.y,
    t
},
t.hsBoxIntersection = function(e, t, n) {

    n.min.x = Math.max(e.min.x, t.min.x),
    n.min.y = Math.max(e.min.y, t.min.y),
    n.min.z = Math.max(e.min.z, t.min.z),
    n.max.x = Math.min(e.max.x, t.max.x),
    n.max.y = Math.min(e.max.y, t.max.y),
    n.max.z = Math.min(e.max.z, t.max.z),
    n.isValid()  ||  n.makeEmpty();
    return n
},
t.hsBox2Intersection = function(e, t, n) {

    n.min.x = Math.max(e.min.x, t.min.x),
    n.min.y = Math.max(e.min.y, t.min.y),
    n.max.x = Math.min(e.max.x, t.max.x),
    n.max.y = Math.min(e.max.y, t.max.y),
    n.isValid()  ||  n.makeEmpty();
    return n
};
const s = n(815362),
c = i(n(336612)),
l = new c.Box3,
d = new c.Vector3,
u = new c.Vector3;

function h(e, t, n) {

    const o = (f  ||  (f = [new s.Vector3, new s.Vector3, new s.Vector3, new s.Vector3, new s.Vector3, new s.Vector3, new s.Vector3, new s.Vector3]), f).slice();
    return o[0].resetFromArray([e[0], e[1], e[2]]),
    o[1].resetFromArray([t[0], e[1], e[2]]),
    o[2].resetFromArray([t[0], t[1], e[2]]),
    o[3].resetFromArray([e[0], t[1], e[2]]),
    o[4].resetFromArray([e[0], e[1], t[2]]),
    o[5].resetFromArray([t[0], e[1], t[2]]),
    o[6].resetFromArray([t[0], t[1], t[2]]),
    o[7].resetFromArray([e[0], t[1], t[2]]),
    n  &&  o.forEach((e => e.transform(n))),
    o
}
let f;
const g = (e, t) => e < t ? e : t,
p = (e, t) => e > t ? e : t;
t.calculateIOU = (e, t) => {

    const n = p(0, g(e.XLength, t.XLength) - p(0, 0)) * p(0, g(e.YLength, t.YLength) - p(0, 0)) * p(0, g(e.ZLength, t.ZLength) - p(0, 0));
    return n / (e.XLength * e.YLength * e.ZLength + t.XLength * t.YLength * t.ZLength - n)
}
}
