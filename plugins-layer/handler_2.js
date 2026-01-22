/**
 * Module: Handler
 * Original ID: 131495
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = i(n(416996)),
o = i(n(420799)),
s = i(n(684190)),
l = i(n(999944)),
u = n(946213),
c = function(e, t) {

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
}(n(460920)),
d = n(82652),
p = n(815362),
f = n(635589),
h = n(998242),
g = n(518193);

function y(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return v(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? v(e, t) : void 0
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function v(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}
t.Handler = function() {

    return (0, l.default)((function e() {

        (0, s.default)(this, e), this._signalHook = void 0, this.signalPopulateCustomizedItems = void 0, this.signalItemClickEventTrack = void 0, this._showLeftMenu = void 0, this._app = void 0, this._ignoreMouseEvent = void 0, this._isReadonlyMode = void 0, this._readonlyShowItems = void 0, this.timeId = void 0, this._lastMousePos = void 0, this._isDisableLeftmenu = void 0, this._timeout = void 0, this._docElement = void 0, this.hideByCmd = void 0
    }), [{

        key: "init",
        value: function(e, t) {

            var n = this;
            this._signalHook = new f.HSCore.Util.SignalHook(this), this.signalPopulateCustomizedItems = t.signalPopulateCustomizedItems, this.signalItemClickEventTrack = t.signalItemClickEventTrack, this._showLeftMenu = !1, this._app = e, this._ignoreMouseEvent = !1, this._isReadonlyMode = !1, this._readonlyShowItems = [];
            var i = e.selectionManager;
            this._signalHook.listen(i.signalSelectionChanged, this._onSelectionChanged), this._docElement = document.documentElement, $(document).bind("keydown", "esc", this.escHideLeftMenu.bind(this)), window.oncontextmenu = function() {

                return !1
            }, g.HSDevice.Mouse.mouse2d.bind(this, (function(t) {

            var i = t.data.event  ||  window.event;
            if (t.data.type   == =  g.HSDevice.MouseEvents.Click  ||  t.data.type   == =  g.HSDevice.MouseEvents.DBLClick) {

                if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

                    if (3  ! ==   i.which) return
                } else if (1  ! ==   i.which) return;
            if (!e.is3DViewActive()  &&  !(e.cmdManager.current  &&  [HSFPConstants.CommandType.MergeWall, HSFPConstants.CommandType.CutWall, HSFPConstants.CommandType.AlignWall, HSFPConstants.CommandType.DivideSpace].includes(e.cmdManager.current.type)  ||  n._ignoreMouseEvent)) {

                var a = {

                    x: i.pageX,
                    y: i.pageY
                },
            r = n.initData(n.signalPopulateCustomizedItems, a);
            return n.showLeftMenuBar(a, r), !0
        }
}
})), g.HSDevice.Mouse.mouse3d.bind(this, (function(t) {

var i = t.data.event  ||  window.event;
if (t.data.type   == =  g.HSDevice.MouseEvents.Click  ||  t.data.type   == =  g.HSDevice.MouseEvents.DBLClick) {

    if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

        if (3  ! ==   i.which) return
    } else if (1  ! ==   i.which) return;
if (!e.is2DViewActive()  &&  !n._ignoreMouseEvent) {

    var a = {

        x: i.pageX,
        y: i.pageY
    },
r = n.initData(n.signalPopulateCustomizedItems, a);
return n.showLeftMenuBar(a, r), !0
}
}
})), g.HSDevice.Mouse.mouseAux2d  &&  g.HSDevice.Mouse.mouseAux2d.bind(this, (function(t) {

var i = t.data.event  ||  window.event;
if (t.data.type   == =  g.HSDevice.MouseEvents.Click) {

    if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

        if (3  ! ==   i.which) return
    } else if (1  ! ==   i.which) return;
if (!e.is3DViewActive()  &&  !n._ignoreMouseEvent) {

    var a = {

        x: i.pageX,
        y: i.pageY
    },
r = n.initData(n.signalPopulateCustomizedItems, a);
return n.showLeftMenuBar(a, r), !0
}
}
})), g.HSDevice.Mouse.mouseAux3d  &&  g.HSDevice.Mouse.mouseAux3d.bind(this, (function(t) {

var i = t.data.event  ||  window.event;
if (t.data.type   == =  g.HSDevice.MouseEvents.Click) {

    if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

        if (3  ! ==   i.which) return
    } else if (1  ! ==   i.which) return;
if (!e.is2DViewActive()  &&  !n._ignoreMouseEvent) {

    var a = {

        x: i.pageX,
        y: i.pageY
    },
r = n.initData(n.signalPopulateCustomizedItems, a);
return n.showLeftMenuBar(a, r), !0
}
}
})), this.registerSignal()
}
}, {

key: "ignoreMouseEvent",
set: function(e) {

    this._ignoreMouseEvent = e
}
}, {

key: "registerSignal",
value: function() {

    this._signalHook.listen(this._app.cmdManager.signalCommandStarted, this._onCmdStart).listen(this._app.cmdManager.signalCommandTerminated, this._onCmdEnd).listen(this._app.activeView.signalViewBoxChanged, this._controlLeftMenuDisplay).listen(this._app.signalCameraChangeEnd, this._controlLeftMenuDisplay)
}
}, {

key: "_onCmdStart",
value: function(e) {

    switch (e.data.cmd.type) {

        case HSFPConstants.CommandType.SmartReplaceContent:
        this._ignoreMouseEvent = !0;
        break;
        case HSFPConstants.CommandType.PointSelect:
        break;
        default:
        this._cmdLeftMenuHide()
    }
}
}, {

key: "_onCmdEnd",
value: function(e) {

    switch (e.data.cmd.type) {

        case HSFPConstants.CommandType.SmartReplaceContent:
        this._ignoreMouseEvent = !1;
        break;
        case HSFPConstants.CommandType.PointSelect:
        break;
        default:
        this._cmdLeftMenuDisplay()
    }
}
}, {

key: "_cmdLeftMenuHide",
value: function() {

    this._showLeftMenu  &&  ((0, d.hideLeftMenu)(), this.hideByCmd = !0)
}
}, {

key: "_cmdLeftMenuDisplay",
value: function() {

    this.hideByCmd  &&  (this.displayLeftMenu(), this.hideByCmd = !1)
}
}, {

key: "_controlLeftMenuDisplay",
value: function() {

    var e = this;
    this._showLeftMenu  &&  (this.timeId  &&  clearTimeout(this.timeId), this.hideLeftMenu(), this.timeId = setTimeout((function() {

        e.displayLeftMenu()
    }), 300))
}
}, {

key: "updateLeftMenuPosition",
value: function() {

    var e = this.autoFitMenu(void 0, void 0, document.querySelector(".hs-left-menu"));
    (0, d.updatePosition)(e)
}
}, {

key: "registerMouseEventCallBack",
value: function(e) {

    var t = this;
    e  &&  e.bind(this, (function(e) {

        var n = e.data.event  ||  window.event;
        if (e.data.type   == =  g.HSDevice.MouseEvents.Click) {

            if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

                if (3  ! ==   n.which) return
            } else if (1  ! ==   n.which) return;
        if (!(t._app.is3DViewActive()  ||  t._app.cmdManager.current  &&  t._app.cmdManager.current.type   == =  HSFPConstants.CommandType.Sketch2d.CopyFaces)) {

            var i = {

                x: n.pageX,
                y: n.pageY
            },
        a = t.initData(t.signalPopulateCustomizedItems, i);
        return t.showLeftMenuBar(i, a), !0
    }
}
}))
}
}, {

key: "unregisterMouseEventCallBack",
value: function(e) {

    e.unbind(this)
}
}, {

key: "register3DMouseEventCallBack",
value: function(e) {

    var t = this;
    e  &&  e.bind(this, (function(e) {

        var n = e.data.event  ||  window.event;
        if (e.data.type   == =  g.HSDevice.MouseEvents.Click) {

            if (0   == =  g.HSApp.Util.StorageUtil.getUserSettingContextMenu()) {

                if (3  ! ==   n.which) return
            } else if (1  ! ==   n.which) return;
        if (!t._app.is2DViewActive()) {

            var i = {

                x: n.pageX,
                y: n.pageY
            },
        a = t.initData(t.signalPopulateCustomizedItems, i);
        return t.showLeftMenuBar(i, a), !0
    }
}
}))
}
}, {

key: "uninit",
value: function() {

    this._docElement = null, this._signalHook.unlistenAll()
}
}, {

key: "onItemClickEventTrack",
value: function() {

    this.signalItemClickEventTrack.dispatch()
}
}, {

key: "renderMenu",
value: function(e, t) {

    var n = this,
    i = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2]  &&  (0, d.destroyLeftMenu)(), this._isReadonlyMode  &&  t.forEach((function(e) {

        n._readonlyShowItems.length ? n._readonlyShowItems.find((function(t) {

            e.id
        }))  &&  (e.unusable = !0, e.children = []) : (e.unusable = !0, e.children = [])
})), (0, d.showLeftMenu)(t, e, {

autoFit: this.autoFitMenu.bind(this, i),
onLeftMenuClose: this.onLeftMenuClose
}).then((function(e) {

e  &&  (n._showLeftMenu = !0)
}))
}
}, {

key: "onLeftMenuClose",
value: function() {

    this._showLeftMenu = !1
}
}, {

key: "_onSelectionChanged",
value: function(e) {

    var t = e.data;
    t  &&  !t.newEntities  &&  this.hideLeftMenu(), u.DataBuilder.getInstance().unRegisterHotKey()
}
}, {

key: "refreshMenuItems",
value: function() {

    if (this._lastMousePos  &&  !this._app.is3DViewActive()) {

        var e = this._lastMousePos;
        this.showLeftMenuBar(e, void 0)
    }
}
}, {

key: "autoFitMenuOld",
value: function(e, t, n) {

    if (t  &&  t.x  &&  t.y  ||  !this._lastMousePos  ||  (t = this._lastMousePos), t.x  &&  t.y) {

        var i = void 0,
        a = {

            x: t.x,
            y: t.y
        };
    this._lastMousePos = a;
    var s = this._app.is2DViewActive(),
    l = this._app.selectionManager.selected(),
    u = document.body;
    s ? e  &&  (u = document.querySelector(".editor3dContainer")) : e  &&  (u = document.querySelector(".editor2dContainer"));
    var c = g.HSApp.Util.UI.getUIBoundings(this._docElement, this._app),
    d = g.HSApp.Util.UI.getElementBoundingBox(u);
    if (s  &&  !e) {

        var p = new Map([
            [0, "123"],
            [1, "241"],
            [2, "341"],
            [3, "432"]
        ]),
    h = [],
    v = [],
    m = l[0];
    if (m instanceof f.HSCore.Model.Content)
    if (m instanceof f.HSCore.Model.Opening) i = this.getOpeningPositionOrder(m.rotation);
    else if (m instanceof f.HSCore.Model.CornerWindow) i = this.getCornerWindowPositionOrder(m);
    else {

        var S = m.outline;
        h = g.HSApp.Util.UI.getContentToScreen(S, this._app), v = g.HSApp.Util.UI.getAllStartPointsPosition(S, this._app)
    } else if (m instanceof f.HSCore.Model.Floor) {

    var C = m.getOuterLoopPolygon();
    h = g.HSApp.Util.UI.getContentToScreen(C, this._app), v = g.HSApp.Util.UI.getAllStartPointsPosition(C, this._app)
}
if (v  &&  v.length > 0) {

    var _, M = [].concat((0, o.default)(c), [h]),
    P = y(v.entries());
    try {

        for (P.s(); !(_ = P.n()).done;) {

            var k = (0, r.default)(_.value, 2),
            b = k[0],
            H = k[1],
            w = !1;
            if (!(H.x < 0  ||  H.y < 0  ||  H.y > this._docElement.clientHeight  ||  H.x > this._docElement.clientWidth)) {

                var E, x = y(c);
                try {

                    for (x.s(); !(E = x.n()).done;) {

                        var L = E.value;
                        if (f.HSCore.Util.Math.isPointOnPolygon(H, L)) {

                            w = !0;
                            break
                        }
                }
        } catch (e) {

        x.e(e)
    } finally {

    x.f()
}
if (!w) {

    var T = g.HSApp.Util.UI.getMenuPosition(M, d, n, H, p.get(b), 10);
    if (T  &&  (T  &&  (a = T), t.x  ! ==   a.x  ||  t.y  ! ==   a.y)) break
}
}
}
} catch (e) {

P.e(e)
} finally {

P.f()
}
}
}
if (t.x   == =  a.x  &&  t.y   == =  a.y) {

    var A = e ? 10 : 50,
    D = g.HSApp.Util.UI.getMenuPosition(c, d, n, a, i, A);
    D ? a = D : (e  ||  (a.x = document.body.offsetWidth / 2), a.y = t.y + 30)
}
return {

    left: a.x,
    top: a.y
}
}
}
}, {

key: "getOpeningPositionOrder",
value: function(e) {

    var t, n = -180,
    i = 180,
    a = -90,
    r = 0,
    o = 90;
    switch (Math.round(e)) {

        case n:
        case i:
        t = "341";
        break;
        case a:
        t = "421";
        break;
        case r:
        t = "123";
        break;
        case o:
        t = "132";
        break;
        default:
        t = "123"
    }
return t
}
}, {

key: "getCornerWindowPositionOrder",
value: function(e) {

    var t = e.getHost();
    if (t.instanceOf(HSConstants.ModelClass.NgWall)) {

        var n, i = t.getTransDirection(e).clone().normalize(),
        a = y(new Map([
            ["341", {

                    x: -1,
                    y: 0
                }],
        ["421", {

                x: 0,
                y: 1
            }],
    ["123", {

            x: 1,
            y: 0
        }],
["132", {

        x: 0,
        y: -1
    }]
]).entries());
try {

    for (a.s(); !(n = a.n()).done;) {

        var o = (0, r.default)(n.value, 2),
        s = o[0],
        l = o[1];
        if (l.x   == =  i.x  &&  l.y   == =  i.y) return s
    }
} catch (e) {

a.e(e)
} finally {

a.f()
}
}
}
}, {

key: "autoFitMenu",
value: function(e, t, n) {

    var i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
    },
a = this._app.selectionManager.selected()[0];
if (!t  ||  !t.x  ||  !t.y) {

    if (!this._lastMousePos) return null;
    t = this._lastMousePos
}
this._lastMousePos = t;
var r = i.maxContainer,
o = void 0   == =  r ? document.body : r,
s = i.strategyInfos,
l = i.layoutMangerRegisterKeys,
u = void 0   == =  l ? ["pageHeader", "ToolBar", "ThumbnailView", "RightPropertyBar", "StatusBar", "MaterialPickUpPage", "CatalogLib", "PropertyBar"] : l,
c = i.collisionInfos,
d = void 0   == =  c ? h.UIUtil.getCollisionInfo(u) : c,
f = i.selectedLoop,
g = void 0   == =  f ? h.UIUtil.getSelectionLoop(a) : f,
y = this._app.is2DViewActive();
return e  &&  (o = y ? document.querySelector(".editor3dContainer") : document.querySelector(".editor2dContainer"), s = [{

        offset: new p.Vector2(10, 10),
        directions: [h.Direction.topRight, h.Direction.bottomRight, h.Direction.topLeft, h.Direction.bottomLeft],
        position: new p.Vector2(t),
        strategyHandler: h.UIUtil.strategyHandlers.mouseCollisionIntersect
    }, {

    offset: new p.Vector2(0, 30),
    position: new p.Vector2(t),
    strategyHandler: h.UIUtil.strategyHandlers.mousePos
}]), h.UIUtil.autoFitMenuHandler(t, n, {

maxContainer: o,
strategyInfos: s,
collisionInfos: d,
selectedLoop: g
})
}
}, {

key: "initData",
value: function(e, t) {

    return u.DataBuilder.getInstance().getLeftMenuItem(e, t)
}
}, {

key: "registerStrategy",
value: function(e) {

    return u.DataBuilder.getInstance().registerStrategy(e)
}
}, {

key: "unregisterStrategy",
value: function(e) {

    return u.DataBuilder.getInstance().unregisterStrategy(e)
}
}, {

key: "ungroupEvent",
value: function() {

    var e = this._app.selectionManager.selected();
    c.unGroupButtonEvent({

        entities: e,
        app: this._app
    })
}
}, {

key: "groupEvent",
value: function() {

    var e = this._app.selectionManager.selected();
    c.groupButtonEvent({

        entities: e,
        app: this._app
    })
}
}, {

key: "hideEvent",
value: function() {

    var e = this._app.selectionManager.selected();
    c.hideEvent({

        entities: e,
        app: this._app
    })
}
}, {

key: "showAllEvent",
value: function() {

    var e = this._app.selectionManager.selected();
    c.showAllEvent({

        entities: e,
        app: this._app
    })
}
}, {

key: "rotateXYPlaneEvent",
value: function() {

    var e = this._app.selectionManager.selected();
    c.rotateXYPlaneEvent({

        entities: e,
        app: this._app
    })
}
}, {

key: "showLeftMenuBar",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2]  &&  arguments[2],
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3]  &&  arguments[3];
    if (!this._isDisableLeftmenu) {

        if (t  ||  (t = this.initData(this.signalPopulateCustomizedItems, e)), this._app  &&  this._app.activeEnvironment  &&  this._app.activeEnvironment.filterLeftItems  &&  (t = this._app.activeEnvironment.filterLeftItems(t)), 0   == =  t.length) return this._timeout  &&  clearTimeout(this._timeout), void(this.isLeftMenuShowed()  &&  this.hideLeftMenu());
        setTimeout ? (this._timeout  &&  clearTimeout(this._timeout), this._timeout = setTimeout((function() {

            n.renderMenu(e, t, i, a)
        }), 300)) : this.renderMenu(e, t, i, a)
}
}
}, {

key: "disableLeftMenu",
value: function() {

    this._isDisableLeftmenu = !0
}
}, {

key: "enableLeftMenu",
value: function() {

    this._isDisableLeftmenu = !1
}
}, {

key: "isLeftMenuShowed",
value: function() {

    return this._showLeftMenu
}
}, {

key: "hideLeftMenu",
value: function() {

    this._showLeftMenu  &&  ((0, d.hideLeftMenu)(), this._showLeftMenu = !1)
}
}, {

key: "displayLeftMenu",
value: function() {

    var e = this;
    this._app.selectionManager.selected().length  &&  (this._showLeftMenu = !0, (0, d.displayLeftMenu)().then((function() {

        e.updateLeftMenuPosition()
    })))
}
}, {

key: "escHideLeftMenu",
value: function(e) {

    if (e = e  ||  window.event, [8, 27, 46, 68, 86].includes(e.keyCode)) {

        if ("INPUT"   == =  e.target.nodeName) return;
        this.hideLeftMenu()
    }
}
}, {

key: "setLeftMenuReadonlyMode",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [];
    this._readonlyShowItems = e, this._isReadonlyMode = !0
}
}, {

key: "setLeftMenuEditMode",
value: function() {

    this._isReadonlyMode = !1
}
}])
}()
}
