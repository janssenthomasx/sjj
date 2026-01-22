/**
 * Module: module_319976
 * Original ID: 319976
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.takeModelCapture = function() {

    return f.apply(this, arguments)
};
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(751224)),
s = n(635589);

function l(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function u(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? l(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return d(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function d(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function p() {

    var e = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0],
    t = HSApp.App.getApp();
    t.getActive3DView().renderScene.background.setVisible(e),
    t.getActive3DView().background.dirty = !0
}

function f() {

    return f = (0, i.default)(r.default.mark((function e() {

        var t, n, a, o, i, l, d, f, g, h, v, m, y, S, b, _, C, k, P, w, M, x, H, R, E, T, A, D, I, O, F, B, N, L, U, j, z, V, q = arguments;
        return r.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                w = function(e) {

                    return e   == =  HSApp.App.getApp().floorplan.scene.activeLayer  ||  t.includes(e)
                }, t = q.length > 0  &&  void 0  ! ==   q[0] ? q[0] : [], n = HSApp.App.getApp(), a = new s.HSCore.Util.BrepBound, o = {

                volume: -1 / 0
            }, i = 1 / 0, l = -1 / 0, d = c(t);
        try {

            for (d.s(); !(f = d.n()).done;) g = f.value, a.appendBound(g.bound), i = Math.min(i, g.z), l = Math.max(l, g.z + g.ZLength), (h = g.XLength * g.YLength * g.ZLength * g.XScale * g.YScale * g.ZScale) > o.volume  &&  (o.model = g, o.volume = h)
        } catch (e) {

        d.e(e)
    } finally {

    d.f()
}
return (v = s.HSCore.Model.Camera.create(s.HSCore.Model.CameraTypeEnum.OrbitView)).view_type = s.HSCore.Model.CameraViewTypeEnum.Orthographic, m = a.center(), v.target_x = m.x, v.target_y = m.y, v.target_z = (i + l) / 2, y = Math.hypot(a.width, a.height, l - i), v.zoom = 1 / (.5 / y), S = Math.PI / 6, b = -Math.PI / 8, o.model  &&  (b  -=  o.model.ZRotation * Math.PI / 180), _ = Math.sin(S) * y, C = Math.cos(S) * y, k = Math.sin(b) * C, P = Math.cos(b) * C, v.x = v.target_x + k, v.z = v.target_z + _ / 4, v.y = v.target_y - P, p(!1), M = n.appSettings.renderingMode, n.appSettings.renderingMode = HSApp.App.RenderingMode.ShadingWithEdges, x = n.selectionManager.selected(), n.selectionManager.unselectAll(), H = n.selectionManager.getCurrentFilter(), n.selectionManager.activateFilter(new HSApp.Selection.Filter), (R = n.is3DViewActive())  ||  n.switchTo3DView(), (E = n.isAux3DViewActive()) ? (A = n.getActive3DView(), T = {

    auxOptions: n.getActive3DView().context.auxOptions,
    envName: A.context.environmentId
}) : n.switchToAux3DView(), D = n.getAux3DView(), E  &&  D.clear(), D.onSizeChange(), D.setupCanvas({

camera: v,
canCreateEntity: w,
forceNoFit: !0
}), e.next = 1, new Promise((function(e) {

setTimeout(e, 1200)
}));
case 1:
return 800, 400, e.next = 2, D.toImage({

    width: 800,
    height: 400
});
case 2:
return I = e.sent, (O = new Image).src = I, e.next = 3, new Promise((function(e) {

    O.onload = e
}));
case 3:
F = O.height, B = O.height / 2, 0, 0, 0, (N = document.createElement("canvas")).width = O.height, N.height = O.height, null  ==  (L = N.getContext("2d"))  ||  L.drawImage(O, B, 0, F, F, 0, 0, F, F), I = N.toDataURL("image/jpeg", 1), D  &&  (D.context.environmentId = void 0), E  &&  T ? ((U = n.getActive3DView()).clear(), U.setupCanvas(u(u({
}, T.auxOptions), {
}, {

forceNoFit: !0
})), U.context.environmentId = T.envName, R  ||  n.switchTo2DView()) : (R  ||  n.switchTo2DView(), n.switchToMainView()), n.selectionManager.activateFilter(H), j = c(x);
try {

    for (j.s(); !(z = j.n()).done;) V = z.value, n.selectionManager.select(V)
} catch (e) {

j.e(e)
} finally {

j.f()
}
return M  &&  (n.appSettings.renderingMode = M), p(!0), e.abrupt("return", I);
case 4:
case "end":
return e.stop()
}
}), e)
}))),
f.apply(this, arguments)
}
}
