/**
 * Module: ModelUtil
 * Original ID: 598316
 * Exports: ModelUtil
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
t.ModelUtil = void 0;
const s = i(n(336612)),
c = n(635589),
l = n(206618);
class d {

    static couldMove(e, t) {

        return e instanceof l.EntityObject ? d.isEntityMoveable(e, t) ? 1 : -1 : 0
    }
static isEntityMoveable(e, t) {

    if (d.isNewAddEntity(e)) {

        const n = e.getTopParent(),
        o = (new s.Matrix4).extractRotation(c.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(n, e)),
        r = new s.Vector3;
        r.setComponent(t, 1),
        r.applyMatrix4(o);
        const a = r.toArray().findIndex((e => c.HSCore.Util.Math.nearlyEquals(Math.abs(e), 1)));
        t = a < 0 ? t : a;
        return ![d.couldXAdapt(e),
            d.couldYAdapt(e),
            d.couldZAdapt(e)][t]
    }
return !1
}
static isRigidEntity() {

    return !0
}
static isFixedEntity(e) {

    return !d.isNewAddEntity(e)
}
static isPmModelEntity(e) {

    return d.isNewAddEntity(e)
}
static isPmModelChild(e) {

    let t = e.getFirstParent();
    for (; t;) {

        if (d.isPmModelEntity(t)) return !0;
        t = t.getFirstParent()
    }
return !1
}
static isPmModelOrHisChildren(e) {

    return d.isPmModelEntity(e)  ||  d.isPmModelChild(e)
}
static getPmModel(e) {

    let t = e;
    for (; t;) {

        if (d.isPmModelEntity(t)) return t;
        t = t.getFirstParent()
    }
}
static getFlatEntities(e, t) {

    const n = new Map;
    return e.traverse((e => {

        n.set(t(e), e)
    })),
n
}
static isNewAddEntity(e) {

    return !!e.soulData ? .newAdded
}
static couldXAdapt(e) {

    return e.soulData ? .adsorbInfo ? .functionAdsorb ? .x ? .adapt
}
static couldYAdapt(e) {

    return e.soulData ? .adsorbInfo ? .functionAdsorb ? .z ? .adapt
}
static couldZAdapt(e) {

    return e.soulData ? .adsorbInfo ? .functionAdsorb ? .y ? .adapt
}
static getToRootNodes(e, t) {

    const n = [];
    let o = e;
    for (; o;) n.push(t ? .get(o.id)  ||  o),
    o = o.getFirstParent();
    return n
}
}
t.ModelUtil = d
}
