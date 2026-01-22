/**
 * Module: EntitySelector
 * Original ID: 28581
 * Exports: EntitySelector
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.EntitySelector = void 0;
var o = a(n(420799)),
i = a(n(797560)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(690294)),
p = a(n(47413)),
d = a(n(325289)),
g = n(980731);

function f(e, t) {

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

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? f(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function h(e, t, n) {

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
var v = {

    mode: 0,
    currentHoverOptId: void 0,
    hoverIds: [],
    selectIds: []
};
t.EntitySelector = function(e) {

    function t() {

        var e;
        return (0, r.default)(this, t),
        (e = h(this, t))._isDeprecated = void 0,
        e._container = void 0,
        e._canvas = void 0,
        e._state = void 0,
        e._isDeprecated = !1,
        e._state = m({
        }, v),
    e.mouseenterHandler = e.mouseenterHandler.bind(e),
    e.mouseleaveHandler = e.mouseleaveHandler.bind(e),
    e.mousemoveHandler = e.mousemoveHandler.bind(e),
    e.clickHandler = e.clickHandler.bind(e),
    e.keyupHandler = e.keyupHandler.bind(e),
    e
}
return (0, u.default)(t, e),
(0, l.default)(t, [{

        key: "mouseenterHandler",
        value: function() {

            this.emit("enter")
        }
}, {

key: "mouseleaveHandler",
value: function() {

    this.emit("leave")
}
}, {

key: "mousemoveHandler",
value: function(e) {

    var t;
    if (this._canvas) {

        var n = null   == =  (t = this._canvas)  ||  void 0   == =  t ? void 0 : t.getIds(e.pageX, e.pageY),
        a = d.default.uuid();
        this._state.currentHoverOptId = a, !e.shiftKey  &&  this._state.selectIds.length > 0  &&  (this._state.selectIds = []), this.setHoverIds(a, []), this.emit("hover", e, a, null  ==  n ? void 0 : n.instanceid, e.shiftKey ? this._state.selectIds : void 0)
    }
}
}, {

key: "clickHandler",
value: function(e) {

    if (0  ! ==   this._state.hoverIds.length)
    if (e.shiftKey) {

        var t = (0, g.getArrUnion)(this._state.selectIds, this._state.hoverIds);
        this.setSelectIds(t.length > 0 ? (0, g.getArrDiff)(this._state.selectIds, this._state.hoverIds) : [].concat((0, o.default)(this._state.selectIds), (0, o.default)(this._state.hoverIds)))
    } else this.setSelectIds(this._state.hoverIds), this.emit("create", this._state.selectIds)
}
}, {

key: "keyupHandler",
value: function(e) {

    "Shift"   == =  e.key  &&  this._state.selectIds.length > 0  &&  this.emit("create", this._state.selectIds)
}
}, {

key: "setHoverIds",
value: function(e, t) {

    var n;
    this._state.currentHoverOptId   == =  e  &&  (this._state.hoverIds = t, null   == =  (n = this._canvas)  ||  void 0   == =  n  ||  n.highlight(this._state.hoverIds, this._state.selectIds))
}
}, {

key: "setSelectIds",
value: function(e) {

    var t;
    this._state.selectIds = e, null   == =  (t = this._canvas)  ||  void 0   == =  t  ||  t.highlight(this._state.hoverIds, this._state.selectIds)
}
}, {

key: "mount",
value: function(e, t) {

    this._isDeprecated  ||  (t.addEventListener("mouseenter", this.mouseenterHandler), t.addEventListener("mouseleave", this.mouseleaveHandler), t.addEventListener("mousemove", this.mousemoveHandler), t.addEventListener("click", this.clickHandler), document.addEventListener("keyup", this.keyupHandler), e.appendChild(t), this._container = e, this._canvas = t, this.emit("load-end"))
}
}, {

key: "unmount",
value: function() {

    var e, t, n, a, o, i, r;
    this._isDeprecated = !0, null   == =  (e = this._canvas)  ||  void 0   == =  e  ||  e.removeEventListener("mouseenter", this.mouseenterHandler), null   == =  (t = this._canvas)  ||  void 0   == =  t  ||  t.removeEventListener("mouseleave", this.mouseleaveHandler), null   == =  (n = this._canvas)  ||  void 0   == =  n  ||  n.removeEventListener("mousemove", this.mousemoveHandler), null   == =  (a = this._canvas)  ||  void 0   == =  a  ||  a.removeEventListener("click", this.clickHandler), document.removeEventListener("keyup", this.keyupHandler), this._canvas  &&  (null   == =  (o = this._container)  ||  void 0   == =  o  ||  o.removeChild(this._canvas)), (null   == =  (i = this._canvas)  ||  void 0   == =  i ? void 0 : i.loseContext)  &&  (null   == =  (r = this._canvas)  ||  void 0   == =  r  ||  r.loseContext()), this._container = void 0, this._canvas = void 0
}
}, {

key: "resetState",
value: function() {

    var e;
    this._state = m({
    }, v), null   == =  (e = this._canvas)  ||  void 0   == =  e  ||  e.highlight(this._state.hoverIds, this._state.selectIds)
}
}, {

key: "load",
value: function(e, t) {

    var n = this;
    if (!this._isDeprecated) {

        var a = t.imageUrl,
        o = t.isPano,
        i = t.width,
        r = t.height,
        l = p.default.pickPano,
        s = p.default.pickImage,
        c = e.clientWidth,
        u = e.clientHeight,
        d = (o ? l : s)(a, Math.floor(2.5 * (o ? c : i)), Math.floor(2.5 * (o ? u : r)), {

            r: 61,
            g: 225,
            b: 197,
            a: Math.floor(76.5),
            gizmoType: "face"
        }, {

        r: 55,
        g: 110,
        b: 255,
        a: Math.floor(76.5),
        gizmoType: "face"
    }, 2, (function(e) {

    return HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Autostyler).mergeSameIdsForIdMap(e)
}));
this.emit("load-start"), d.then((function(t) {

    n.mount(e, t), t.style.width = "".concat(o ? c : i, "px"), t.style.height = "".concat(o ? u : r, "px")
})).catch((function(e) {

n.emit("load-end", e)
}))
}
}
}])
}(g.EventEmitter)
}
