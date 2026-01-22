/**
 * Module: module_167063
 * Original ID: 167063
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(551522)),
s = i(n(56001));
t.default = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this._signalHook = new HSCore.Util.SignalHook(this), this._svgGizmoFactoryMap = new Map
    }), [{

        key: "init",
        value: function(e, t) {

            var n = this._app = e.app,
            i = n.getMain2DView();
            i  &&  this._initSVGView(i);
            var o = n.getAux2DView  &&  n.getAux2DView();
            o  &&  this._initSVGView(o);
            var a = n.getMain3DView();
            a  &&  this._initWebGLView(a);
            var r = n.getAux3DView  &&  n.getAux3DView();
            r  &&  this._initWebGLView(r)
        }
}, {

key: "_initSVGView",
value: function(e) {

    if (e) {

        var t = new r.default(e);
        e.registerGizmoFactory(t), this._svgGizmoFactoryMap.set(e, t)
    }
}
}, {

key: "disableSVGGizmo",
value: function() {

    var e = this;
    this._svgGizmoFactoryMap.forEach((function(t, n) {

        t  &&  (n.unregisterGizmoFactory(t), e._svgGizmoFactoryMap.set(n, void 0))
    }))
}
}, {

key: "enableSVGGizmo",
value: function() {

    var e = this;
    this._svgGizmoFactoryMap.forEach((function(t, n) {

        t  ||  e._initSVGView(n)
    }))
}
}, {

key: "_initWebGLView",
value: function(e) {

    e  &&  e.registerGizmoFactory(new s.default(e))
}
}, {

key: "uninit",
value: function() {

    this._signalHook.unlistenAll()
}
}])
}()
}
