/**
 * Module: module_593798
 * Original ID: 593798
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = i(n(332541)),
o = i(n(420799)),
s = i(n(416996)),
l = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? i : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
u = n(500992);
n(883709);
var c = n(814807),
d = i(n(180928)),
p = i(n(579889));
var f = {

    scrollSpeed: 100,
    nodeSelector: ".layer-list-item",
    handleSelector: ".operations>.operation-icon.grab",
    enableScroll: !0
};
t.default = function(e) {

    var t = (0, l.useRef)(null),
    n = function(e) {

        var t = e.isReadOnlyMode  ||  e.isDarkMode  ||  !e.isEditMode,
        n = (0, l.useState)(t),
        i = (0, s.default)(n, 2),
        a = i[0],
        r = i[1];
        return (0, l.useEffect)((function() {

            r(t)
        }), [t]),
    [a,
        r]
}(e),
i = (0, s.default)(n, 2),
a = i[0],
h = i[1];
return (0, l.useEffect)((function() {

    var n, i = t.current,
    a = null   == =  (n = i.parentElement)  ||  void 0   == =  n ? void 0 : n.parentElement;
    i  &&  e.isVisible  &&  a  &&  setTimeout((function() {

        return a.scrollTop = i.offsetTop
    }), 200)
}), [e.isVisible]),
f.onDragEnd = function(t, n) {

    var i,
    a,
    r = (0, o.default)(e.items),
    s = r.splice(t, 1)[0];
    r.splice(n, 0, s);
    var l = r[n].layer,
    u = null   == =  (i = r[n + 1])  ||  void 0   == =  i ? void 0 : i.layer,
    c = null   == =  (a = r[n - 1])  ||  void 0   == =  a ? void 0 : a.layer;
    e.resetLayerIndex(l, {

        prev: u,
        next: c
    })
},
l.default.createElement(d.default, (0, r.default)({
}, f, {

className: (0, p.default)("layer-list-container", e.isDarkMode  &&  "dark")
}), l.default.createElement(u.Scroll, {

scrollYTip: !0,
type: "simple",
showScroll: !1
}, e.items.map((function(n, i) {

return n.layer ? l.default.createElement(c.LayerListItem, {

    index: i,
    name: n.name  ||  ResourceManager.getString("plugin_layer_edit_unnamed_layer"),
    floorNumber: n.text,
    ref: n.layer.id   == =  e.activeLayer.id ? t : void 0,
    isActive: n.status,
    isRoot: 0   == =  n.index,
    layer: n.layer,
    isHideOperations: a,
    setIsHideOperations: h,
    renameLayer: e.renameLayer,
    removeLayer: e.removeLayer,
    rearrangeLayer: e.resetLayerIndex,
    chooseLayer: e.chooseLayer,
    key: i
}) : null
}))))
}
}
