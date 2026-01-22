/**
 * Module: AddNCustomizedMoldingRequest
 * Original ID: 318698
 * Exports: AddNCustomizedMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AddNCustomizedMoldingRequest = void 0;
var a = i(n(797560)),
o = i(n(420799)),
r = i(n(684190)),
l = i(n(999944)),
s = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589);

function g(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function f(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return m(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? m(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function m(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}

function A(e, t, n, i) {

    var a = (0, u.default)((0, c.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.AddNCustomizedMoldingRequest = function(e) {

    function t(e, n, i) {

        var a;
        return (0, r.default)(this, t),
        (a = v(this, t)).parent = e,
        a.metabase = n,
        a.params = i,
        a.moldingEntity = void 0,
        a._removedMoldings = void 0,
        a._removedMoldings = [],
        a.moldingEntity = void 0,
        a
    }
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = this.params,
            i = this.params.pathCoedge3dsTags,
            a = this.parent.breps,
            r = [],
            l = [];
            if (null  ==  i  ||  i.forEach((function(t) {

                var n = e.parent.findRelatedMoldings(t);
                r.push.apply(r, (0, o.default)(n.overlaped)), l.push.apply(l, (0, o.default)(n.connect))
            })), r.forEach((function(t) {

            p.HSCore.Util.Content.removeNCustomizedModelMolding(t), e._removedMoldings.push(t)
        })), !n.faceTag) {

        var s = l.filter((function(t) {

            var n;
            return (null  ==  t  ||  null   == =  (n = t.parameters)  ||  void 0   == =  n ? void 0 : n.seekId)   == =  e.params.seekId
        })),
    c = p.HSCore.Model.SweeperConnectHelper.getInstance();
    if (s.forEach((function(t) {

        var i;
        if (t  &&  !t.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)) {

            var r, l = !0,
            s = null  ==  n ? void 0 : n.pathCoedge3dsTags,
            u = null  ==  t  ||  null   == =  (i = t.parameters)  ||  void 0   == =  i ? void 0 : i.pathCoedge3dsTags,
            d = f(t.path);
            try {

                for (d.s(); !(r = d.n()).done;) {

                    var g = r.value,
                    h = HSApp.Util.NCustomizedFeatureModel.getRelatedCoedge(g);
                    if (h  &&  null  !=  s  &&  s.includes(h.tag)) return void(l = !1)
                }
        } catch (e) {

        d.e(e)
    } finally {

    d.f()
}
if (s  &&  s.length  &&  u  &&  u.length) {

    var m = c.findCoedgeByTag(s[0], a),
    v = c.findCoedgeByTag(s[s.length - 1], a),
    y = c.findCoedgeByTag(u[0], a),
    A = c.findCoedgeByTag(u[u.length - 1], a);
    m  &&  v  &&  y  &&  A  &&  (v.getCurve().getEndPt().equals(y.getCurve().getStartPt())  ||  v.getCurve().getStartPt().equals(y.getCurve().getStartPt())  &&  v.getCurve() instanceof HSMath.Arc3d  ||  v.getCurve().getEndPt().equals(y.getCurve().getEndPt())  &&  y.getCurve() instanceof HSMath.Arc3d ? s.push.apply(s, (0, o.default)(u)) : null  !=  m  &&  m.getCurve().getStartPt().equals(A.getCurve().getEndPt())  ||  v.getCurve().getEndPt().equals(A.getCurve().getEndPt())  &&  v.getCurve() instanceof HSMath.Arc3d  ||  v.getCurve().getStartPt().equals(A.getCurve().getStartPt())  &&  A.getCurve() instanceof HSMath.Arc3d ? s.unshift.apply(s, (0, o.default)(u)) : l = !1, l  &&  (p.HSCore.Util.Content.removeNCustomizedModelMolding(t), e._removedMoldings.push(t)))
}
}
})), s.length) {

var u = s[0];
Object.assign(n, {

    flipHorizontal: u.flipHorizontal,
    flipVertical: u.flipVertical,
    flip: u.flip,
    offsetX: u.offsetX,
    offsetY: u.offsetY,
    materialData: u.materialData,
    texture: u.texture,
    normalTexture: u.normalTexture,
    normalTextureHigh: u.normalTextureHigh,
    profileWidth: u.profileWidth,
    profileHeight: u.profileHeight
})
}
}
var d = p.HSCore.Util.CustomizedModel.createNCustomizedModelMolding();
this.parent instanceof p.HSCore.Model.NCustomizedModelLightSlot ? this.parent.parent.addChild(d) : this.parent.addChild(d);
var g = h(h({
}, this.metabase.profile), {
}, {

contentTypeStr: this.metabase.profile.contentType.getTypeString()
});
d.init(g, n), this.moldingEntity = d, A(t, "onCommit", this, 3)([])
}
}, {

key: "onUndo",
value: function() {

    var e;
    A(t, "onUndo", this, 3)([]), null   == =  (e = this.moldingEntity)  ||  void 0   == =  e  ||  e.setFlagOn(p.HSCore.Model.EntityFlagEnum.removed)
}
}, {

key: "onRedo",
value: function() {

    A(t, "onRedo", this, 3)([]), this._removedMoldings.forEach((function(e) {

        e.setFlagOn(p.HSCore.Model.EntityFlagEnum.removed)
    }))
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(p.HSCore.Transaction.Common.StateRequest)
}
