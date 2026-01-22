/**
 * Module: module_795868
 * Original ID: 795868
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = n(948579),
i = a(n(68772)),
r = a(n(67312)),
l = a(n(572895)),
s = a(n(571735)),
c = a(n(729864));
t.default = (0, o.connect)((function(e) {

    var t = e.positions;
    return {

        isReadonly: e.isReadonly,
        startIndex: e.navi.startIndex,
        selectedCamera: e.navi.activeCamera,
        positions: t,
        pageSize: e.navi.pageSize
    }
}), {

clickCameraHandler: r.default,
deleteHandler: l.default,
resizeWindowHandler: s.default,
pageButtonHandler: c.default
})(i.default)
}
