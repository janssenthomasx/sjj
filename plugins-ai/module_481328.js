/**
 * Module: module_481328
 * Original ID: 481328
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    u = n(948579),
    p = a(n(7810)),
    d = a(n(776131)),
    g = a(n(151983)),
    f = a(n(60347)),
    m = a(n(302869)),
    h = (a(n(370889)), n(390905)),
    y = n(403381);

    function v(e, t) {

        var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
        if (!n) {

            if (Array.isArray(e)  ||  (n = function(e, t) {

                if (e) {

                    if ("string"  ==  typeof e) return C(e, t);
                    var n = {
                    }.toString.call(e).slice(8, -1);
                return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? C(e, t) : void 0
            }
    }(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

    n  &&  (e = n);
    var a = 0,
    o = function() {
    };
return {

    s: o,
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
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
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
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function C(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function _(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var b = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = _(this, t, [{

                name: "Camera Position Plugin",
                description: "List camera position list",
                dependencies: [HSFPConstants.PluginType.ContextualTools]
            }])).isReadonly = !1,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c, g = this;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n]), this.app = e.app, $("#plugin-container").append('<div id="'.concat(h.rootDivId, '"></div>')), ReactDOM.render(React.createElement(u.Provider, {

            store: p.default
        }, React.createElement(d.default, null)), document.getElementById(h.rootDivId)), this.app.selectionManager.signalSelectionChanged.listen((function() {

        g.isShown()  &&  !g.isPinned()  &&  g.hide()
    })), this.app.signalViewActivated.listen((function(e) {

    g.app.activeView;
    g.app.is2DViewActive()  &&  g.isShown()  &&  !g.isPinned()  &&  g.hide()
}), this), (0, y.getContextualToolsPlugin)().signalContralPopup.listen((function(e) {

g._checkHide()
})), this.app.signalDocumentOpened.listen(this.loadCameraInfo, this)
}
}, {

key: "loadCameraInfo",
value: function() {

    var e = this;
    if (0   == =  this.app.floorplan.snapshots.length) {

        var t = this.app.designMetadata.get("cameraposition");
        t  &&  window.fetch(t).then((function(e) {

            if (e.status  >=  200  &&  e.status < 300) return e;
            var t = codeMessage[e.status]  ||  e.statusText;
            throw new RIBPApiError(t, e.status  ||  RIBPApiStatus.STATUS_GENERAL_ERROR)
        })).then((function(e) {

        return e.json()
    })).then((function(t) {

    var n, a = v(t.positions);
    try {

        for (a.s(); !(n = a.n()).done;) {

            var o = n.value;
            e.app.floorplan.snapshots.push(o)
        }
} catch (e) {

a.e(e)
} finally {

a.f()
}
}))
}
}
}, {

key: "show",
value: function(e) {

    p.default.dispatch((0, g.default)(e, this.isReadonly))
}
}, {

key: "hide",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.orbitview.Plugin").signalCameraPositionPopup.dispatch({

        isActive: !1
    }), p.default.dispatch((0, f.default)())
}
}, {

key: "isShown",
value: function() {

    return p.default.getState().isShown
}
}, {

key: "setCameraPositionEditMode",
value: function() {

    this.isReadonly = !1, p.default.dispatch((0, m.default)(!1))
}
}, {

key: "setCameraPositionReadonlyMode",
value: function() {

    this.isReadonly = !0, p.default.dispatch((0, m.default)(!0))
}
}, {

key: "isPinned",
value: function() {

    return p.default.getState().isPinned
}
}, {

key: "_checkHide",
value: function() {

    this.isShown()  &&  !this.isPinned()  &&  this.hide()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.cameraposition.Plugin", b)
}
