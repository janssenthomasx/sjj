/**
 * Module: ThreeDViewer
 * Original ID: 536368
 * Exports: ThreeDViewer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ThreeDViewer = void 0;
var o = a(n(416996)),
i = n(304883);
n(226410);
t.ThreeDViewer = function(e) {

    var t = e.close,
    n = e.taskId,
    a = e.jid,
    r = (0, i.useState)(n),
    l = (0, o.default)(r, 2),
    s = l[0],
    c = l[1],
    u = function(e) {

        if (e.data  &&  "closePopup"   == =  e.data.eType) t()
    },
p = (0, i.useRef)(null),
d = (0, i.useState)(!0),
g = (0, o.default)(d, 2),
f = (g[0], g[1]);
(0, i.useEffect)((function() {

    return p.current  &&  (p.current.onload = function() {

        f(!1)
    }), window.addEventListener("message", u, !1),
function() {

    window.removeEventListener("message", u, !1)
}
}), [s]),
(0, i.useEffect)((function() {

    s  ||  h()
}), []);
var m = HSApp.Catalog.BaseApiManager.getInstance(),
h = function() {

    a  &&  m.dataManager.queryAiModelerSchedule({

        jid: a
    }).then((function(e) {

    c(e.taskId)
}))
};
return React.createElement("div", {

    className: "viewer-content"
}, s  &&  React.createElement("iframe", {

ref: p,
style: {

    width: "100%",
    height: "100%"
},
src: "https://".concat(HSApp.Config.EZHOME_HOST, "/ai-modeler/viewer?taskId=").concat(s)
}))
}
}
