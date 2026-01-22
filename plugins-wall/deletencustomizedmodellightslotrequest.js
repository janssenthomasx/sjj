/**
 * Module: DeleteNCustomizedModelLightSlotRequest
 * Original ID: 772943
 * Exports: DeleteNCustomizedModelLightSlotRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteNCustomizedModelLightSlotRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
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

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function f(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.DeleteNCustomizedModelLightSlotRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t))._lightSlot = e,
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            if (0  ! ==   this._lightSlot.length) {

                var e, t = this._lightSlot[0].getUniqueParent(),
                n = d(this._lightSlot);
                try {

                    var i = function() {

                        var n = e.value;
                        (n.facematerialmap.forEach((function(e) {

                            var t;
                            if (e  &&  null  ! ==   (t = e.material)  &&  void 0  ! ==   t  &&  null  ! ==   (t = t.mixpaint)  &&  void 0  ! ==   t  &&  t.faceGroup.faceGroupId) {

                                var i, a = null   == =  (i = e.material)  ||  void 0   == =  i  ||  null   == =  (i = i.mixpaint)  ||  void 0   == =  i ? void 0 : i.faceGroup.getFaceIds(),
                                o = n.getUniqueParent();
                                if (!o) return;
                                a.filter((function(e) {

                                    return !e.includes("NCustomizedModelLightSlot-")
                                })).forEach((function(e) {

                                var t = o.getFaceTagByMeshKey(e),
                                n = o.facematerialmap.get(t);
                                if (n) {

                                    var i = n.material.clone();
                                    i.mixpaint.faceEntity = o, i.mixpaint.faceId = o.getMeshKeyByFaceTag(t), o.setFaceMaterialPolygon(i, t, n.material.seekId), n.material.mixpaint = i.mixpaint;
                                    var a = HSApp.App.getApp().getActive2DView().displayList[t];
                                    a  &&  (a.materialDirty = !0, a.dirtyGraph())
                                }
                        }))
                }
        })), n.lightSlotId.includes("parametricCeilingAddSlot")) ? t.removeParametricSelfLightSlot(n.lightSlotId): u.HSCore.Util.Content.removeNCustomizedModelLightSlot(n)
};
for (n.s(); !(e = n.n()).done;) i()
} catch (e) {

n.e(e)
} finally {

n.f()
}
t  &&  (t instanceof u.HSCore.Model.NCustomizedParametricCeiling  ||  t instanceof u.HSCore.Model.NCustomizedParametricBackgroundWall)  &&  t.dirtyChildModels(!0)
}
}
}, {

key: "onUndo",
value: function() {

    f(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    f(t, "onRedo", this, 3)([]);
    var e, n = d(this._lightSlot);
    try {

        for (n.s(); !(e = n.n()).done;) {

            var i = e.value;
            null  ==  i  ||  i.setFlagOn(u.HSCore.Model.EntityFlagEnum.removed), i.getSelfHostLightBand()[0].setFlagOn(u.HSCore.Model.EntityFlagEnum.removed)
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
