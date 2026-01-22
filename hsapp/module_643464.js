/**
 * Module: module_643464
 * Original ID: 643464
 */

(e, t, i) => {

    var n;
    i.g,
    n = (e, t) => (() => {

        "use strict";
        var i = {

            5309: e => {

                e.exports = t
            },
        9859: t => {

            t.exports = e
        }
},
n = {
};

function s(e) {

    var t = n[e];
    if (void 0  ! ==   t) return t.exports;
    var o = n[e] = {

        exports: {
        }
};
return i[e](o, o.exports, s), o.exports
}
s.d = (e, t) => {

    for (var i in t) s.o(t, i)  &&  !s.o(e, i)  &&  Object.defineProperty(e, i, {

        enumerable: !0,
        get: t[i]
    })
}, s.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), s.r = e => {

"undefined"  !=  typeof Symbol  &&  Symbol.toStringTag  &&  Object.defineProperty(e, Symbol.toStringTag, {

    value: "Module"
}), Object.defineProperty(e, "__esModule", {

value: !0
})
};
var o = {
};
s.r(o), s.d(o, {

    Key: () => M,
    Key2d: () => E,
    Key3d: () => v,
    KeyEvents: () => l,
    Mouse: () => m,
    MouseEvents: () => a,
    MouseInteractor2D: () => d,
    MouseInteractor3D: () => p
});
var r = s(9859);
const a = {

    Click: "click",
    DBLClick: "dblclick",
    DragStart: "dragstart",
    DragEnd: "dragend",
    DragMove: "dragmove",
    Hover: "hover",
    Down: "mousedown",
    Move: "mousemove",
    Out: "mouseout",
    Over: "mouseover",
    Up: "mouseup",
    TouchCancel: "touchcancel",
    TouchEnd: "touchend",
    TouchMove: "touchmove",
    TouchStart: "touchstart",
    Wheel: "wheel"
};
Object.freeze(a);
const l = {

    Down: "keydown",
    Up: "keyup",
    Press: "keypress"
};
Object.freeze(l);
class c {

    constructor(e) {

        this._eventHooks = new Map, this._eventSignal = new r.HSCore.Util.Signal(this), this.trackingViewObject = void 0, this.draggingViewObject = void 0, this.draggingIntersectPoint = void 0, this._dragStartMousePos = void 0, this._entityCenterInScreenPos = void 0, this._dragMoveEntityCenterPos = void 0, this.isMouseDown = !1, this.context = e
    }
get logger() {

    return this._logger  ||  (this._logger = log.logger("Mouse Device")), this._logger
}
get canvas() {

    return this.context ? this.context.hscanvas : void 0
}
bind(e, t) {

    this.unbind(e);
    let i = this._eventHooks.get(e);
    i  ||  (i = new r.HSCore.Util.SignalHook(e), this._eventHooks.set(e, i), i.listen(this._eventSignal, t, e))
}
unbind(e) {

    const t = this._eventHooks.get(e);
    t  &&  (t.unlistenGroup(e), this._eventHooks.delete(e))
}
setTrackingEntity(e) {

    var t;
    e ? (e.instanceOf(r.HSConstants.ModelClass.NgGroup)  &&  (e = e.members[0]), this.trackingViewObject = null   == =  (t = this.canvas)  ||  void 0   == =  t ? void 0 : t.displayList[e.id], this.draggingIntersectPoint  ||  (this.draggingIntersectPoint = {

        x: e.x  ||  0,
        y: e.y  ||  0,
        z: e.z  ||  0
    })) : this.trackingViewObject = void 0
}
setDragMoveEntityCenterPos(e) {

    this._dragMoveEntityCenterPos = e
}
get cmdMgr() {

    return this._cmdMgr  ||  (this._cmdMgr = HSApp.App.getApp().cmdManager), this._cmdMgr
}
get environmentManager() {

    return HSApp.App.getApp().environmentManager
}
_pick(e, t) {

    return {

        event: t.event
    }
}
_log(e) {

    this.logger.debug(e)
}
_onmousedown(e, t) {

    this.isMouseDown = !0;
    let i = !1;
    if (!HSApp.App.getApp().is3DViewActive()) return i;
    const n = t.pickResults;
    if (!n  ||  0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.onMouseDown  &&  (i = s.onMouseDown(t)), i
}
_onmouseup(e, t) {

    this.isMouseDown  &&  (this.draggingViewObject = null, this.draggingIntersectPoint = void 0), this.isMouseDown = !1;
    let i = !1;
    const n = t.pickResults;
    if (!n  ||  0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.onMouseUp  &&  (i = s.onMouseUp(t)), i
}
_onmousemove(e, t) {

    this.canvas  &&  HSApp.App.getApp().setMouseOnView(this.canvas);
    let i = !1;
    const n = t.pickResults;
    if (!n  ||  0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.onMouseMove  &&  (i = s.onMouseMove(t)), i
}
_onmouseout(e, t) {

    return HSApp.App.getApp().setMouseOnView(void 0), !1
}
_onmouseover(e, t) {

    return !1
}
_ondragstart(e, t) {

    return !1
}
_ondragend(e, t) {

    this._dragMoveEntityCenterPos = void 0, this._dragStartMousePos = void 0, this._entityCenterInScreenPos = void 0;
    let i = !1;
    return this.draggingViewObject  &&  this.draggingIntersectPoint ? (this.draggingViewObject  &&  this.draggingViewObject.onDragEnd  &&  (i = this.draggingViewObject.onDragEnd(t)), i) : i
}
_ondragmove(e, t) {

    this.canvas  &&  HSApp.App.getApp().setMouseOnView(this.canvas);
    let i = !1;
    return this.draggingViewObject  &&  this.draggingViewObject.onDragMove  &&  (i = this.draggingViewObject.onDragMove(t)), i
}
_onclick(e, t) {

    var i;
    this._dragStartMousePos = void 0, this._entityCenterInScreenPos = void 0, this._dragMoveEntityCenterPos = void 0;
    let n = !1;
    const s = t.pickResults;
    if (!s  ||  0   == =  s.length) return null   == =  (i = this.canvas)  ||  void 0   == =  i  ||  i.context.controller.dispatch(a.Click, null, {

        entity: null,
        event: e
    }), n;
const o = s[0].viewObject;
return o  &&  o.onClick  &&  (n = o.onClick(t)), n
}
_ondblclick(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (!n  ||  0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.ondblclick  &&  (i = s.ondblclick(t)), i
}
_onwheel(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (!n  ||  0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s ? (s  &&  s.onMouseWheel  &&  (i = s.onMouseWheel(e, t)), i) : i
}
_getPickedLayer(e) {
}
reset() {

    this.isMouseDown = !1, this.draggingViewObject = null
}
}
const h = c;
Object.values(a).forEach((e => {

    c.prototype["on" + e] = function(t) {

        const i = this["_on" + e],
        n = this._pick(e, t),
        s = i  &&  i.call(this, t.event, n)  ||  t.callback  &&  t.callback();
        return s  ||  (n.type = e, this._eventSignal.dispatch(n)), s
    }
}));
class d extends h {

    constructor(e) {

        super(e), this._canvas = e.hscanvas, this.draggingBasePoint = void 0
    }
get background() {

    var e;
    return null   == =  (e = this._canvas)  ||  void 0   == =  e ? void 0 : e.background
}
_getViewObject(e) {

    var t, i;
    return this.draggingViewObject ? this.draggingViewObject : e ? (null   == =  (t = this._canvas)  ||  void 0   == =  t ? void 0 : t.background)  &&  e   == =  this._canvas.background.entity ? this._canvas.background : null   == =  (i = this._canvas)  ||  void 0   == =  i ? void 0 : i.getDisplayItem(e) : void 0
}
pickResults(e) {

    return []
}
_createParam(e, t) {

    var i, n, s, o, r, l, c;
    const h = t.event,
    d = {

        event: h,
        entity: t.entity,
        position: (null   == =  (i = this._canvas)  ||  void 0   == =  i ? void 0 : i.screenPointToModel) ? this.canvas.screenPointToModel([h.clientX, h.clientY]) : HSApp.View.SVG.Util.ScreenPointToModel([h.clientX, h.clientY], null   == =  (n = this._canvas)  ||  void 0   == =  n ? void 0 : n.context),
        viewType: "2d"
    };
if (e  ==  a.DragMove  &&  this.draggingBasePoint) {

    const e = [h.clientX - this.draggingBasePoint.x, h.clientY - this.draggingBasePoint.y],
    t = (null   == =  (s = this._canvas)  ||  void 0   == =  s ? void 0 : s.screenVectorToModel) ? this._canvas.screenVectorToModel(e) : HSApp.View.SVG.Util.ScreenVectorToModel(e, null   == =  (o = this._canvas)  ||  void 0   == =  o ? void 0 : o.context),
    i = (null   == =  (r = this._canvas)  ||  void 0   == =  r ? void 0 : r.modelToScreenFactor) ? null   == =  (l = this._canvas)  ||  void 0   == =  l ? void 0 : l.modelToScreenFactor() : HSApp.View.SVG.Util.ModelToScreenFactor(null   == =  (c = this._canvas)  ||  void 0   == =  c ? void 0 : c.context);
    Object.assign(d, {

        offset: t,
        screenOffset: e,
        modelToScreen: i
    })
}
return d
}
_pick(e, t) {

    var i;
    let n = this._createParam(e, t);
    const s = t.entity ? null   == =  (i = this._canvas)  ||  void 0   == =  i ? void 0 : i.displayList[t.entity.id] : void 0;
    let o = this.draggingViewObject  ||  this.trackingViewObject  ||  s;
    if (o = t.element  &&  o  &&  o.pickChildViewObject ? o.pickChildViewObject(t.element) : o, o  &&  o.controller) {

        const t = o.controller["compose" + e + "param"];
        t  &&  (n = t.call(o.controller, n))
    }
let r = [];
return r = e  ==  a.DragEnd  ||  e  ==  a.Down ? this.pickResults(t.event) : o ? [{

        viewObject: o
    }] : [], Object.assign(n, {

pickResults: r
}), n
}
_mousedownHandler(e, t) {

    let i = !1;
    const n = this._getViewObject(t.entity);
    return !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.Down, t.entity, t)), i
}
_mousemoveHandler(e, t) {

    let i = !1;
    const n = this._getViewObject(t.entity);
    return !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.Move, t.entity, t)), i
}
_mouseupHandler(e, t) {

    let i = !1;
    const n = this._getViewObject(t.entity);
    return !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.Up, t.entity, t)), i
}
_dragstartHandler(e, t) {

    let i = !1,
    n = this._getViewObject(t.entity);
    return t.pickResults.length > 0  &&  (n = t.pickResults[0].viewObject), !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.DragStart, t.entity, t)), this.draggingViewObject = n, i
}
_dragmoveHandler(e, t) {

    let i = !1;
    return !i  &&  this.draggingViewObject  &&  this.draggingViewObject.controller  &&  (i = this.draggingViewObject.controller.dispatch(a.DragMove, t.entity, t)), i
}
_dragendHandler(e, t) {

    let i = !1;
    return !i  &&  this.draggingViewObject  &&  this.draggingViewObject.controller  &&  (i = this.draggingViewObject.controller.dispatch(a.DragEnd, t.entity, t)), i
}
_clickHandler(e, t) {

    let i = !1;
    const n = this._getViewObject(t.entity);
    return !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.Click, t.entity, t)), i
}
_dblclickHandler(e, t) {

    let i = !1;
    const n = this._getViewObject(t.entity);
    return !i  &&  n  &&  n.controller  &&  (i = n.controller.dispatch(a.DBLClick, t.entity, t)), i
}
_onmousedown(e, t) {

    var i;
    let n = super._onmousedown(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Down, t))  ||  this.environmentManager.receive(a.Down, t)  ||  this._mousedownHandler(e, t), n)
}
_onmouseup(e, t) {

    var i;
    let n = super._onmouseup(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Up, t))  ||  this.environmentManager.receive(a.Up, t)  ||  this._mouseupHandler(e, t), n)
}
_onmousemove(e, t) {

    var i;
    let n = super._onmousemove(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Move, t))  ||  this.environmentManager.receive(a.Move, t)  ||  this._mousemoveHandler(e, t), n)
}
_onmouseover(e, t) {

    return super._onmouseover(e, t), !1
}
_onmouseout(e, t) {

    return super._onmouseover(e, t), !1
}
_ondragstart(e, t) {

    var i, n;
    let s = super._ondragstart(e, t);
    return !!s  ||  (this.draggingBasePoint = {

        x: e.clientX,
        y: e.clientY
    }, s = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragStart, t))  ||  this.environmentManager.receive(a.DragStart, t)  ||  this._dragstartHandler(e, t)  ||  this.background  &&  (null   == =  (n = this.background.controller)  ||  void 0   == =  n ? void 0 : n.dispatch(a.DragStart, t.entity, t)), s)
}
_ondragend(e, t) {

    var i, n;
    let s = super._ondragend(e, t);
    return !!s  ||  (s = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragEnd, t))  ||  this.environmentManager.receive(a.DragEnd, t)  ||  this._dragendHandler(e, t)  ||  this.background  &&  (null   == =  (n = this.background.controller)  ||  void 0   == =  n ? void 0 : n.dispatch(a.DragEnd, t.entity, t)), this.draggingViewObject = void 0, this.draggingBasePoint = void 0, s)
}
_ondragmove(e, t) {

    var i, n;
    let s = super._ondragmove(e, t);
    return !!s  ||  (s = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragMove, t))  ||  this.environmentManager.receive(a.DragMove, t)  ||  this._dragmoveHandler(e, t)  ||  this.background  &&  (null   == =  (n = this.background.controller)  ||  void 0   == =  n ? void 0 : n.dispatch(a.DragMove, t.entity, t)), s)
}
_onclick(e, t) {

    var i;
    let n = super._onclick(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Click, t))  ||  this.environmentManager.receive(a.Click, t)  ||  this._clickHandler(e, t), n)
}
_ondblclick(e, t) {

    var i;
    let n = super._ondblclick(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DBLClick, t))  ||  this.environmentManager.receive(a.DBLClick, t)  ||  this._dblclickHandler(e, t), n)
}
_onwheel(e, t) {

    var i;
    let n = super._onwheel(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Wheel, {

        event: e
    }))  ||  this.environmentManager.receive(a.Wheel, t), n)
}
}
var u = s(5309);
class p extends h {

    constructor(e) {

        super(e), this._mouseOverObj = void 0, this.draggingIntersectPoint = void 0, this.orthCameraDraggingStartPoint = void 0, this._pickResults = void 0
    }
get camera() {

    return this.context.viewControl
}
get canvas() {

    return this.context.hscanvas
}
_updateCurrentOver(e, t, i) {

    var n, s;
    const o = e ? e.viewObject : void 0,
    r = o  &&  o.entity ? o.entity.id : "";
    if (o  &&  o   == =  this._mouseOverObj) {

        this._log(`Interactor3D! onMouseOver ${
            r
        }`);
    const n = this._createParam([e], t, i);
    return n.type = a.Over, n.isOnlyMeshChange = !0, void(o.onMouseOver  &&  o.onMouseOver(n))
}
if (this._mouseOverObj) {

    if (!this._mouseOverObj.disposed) {

        const e = this._mouseOverObj.entity;
        let i = {

            type: a.Out,
            entity: e,
            event: t
        };
    if (this._mouseOverObj.controller) {

        this._log(`Interactor3D! controller -- onMouseOut ${
            r
        }`);
    const e = this._mouseOverObj.controller["compose" + a.Out + "param"];
    e  &&  (i = e.call(this._mouseOverObj.controller, i))
}
this._mouseOverObj.onMouseOut  &&  (this._log(`Interactor3D! viewObj -- onMouseOut ${
    r
}`), this._mouseOverObj.onMouseOut(i)), (null   == =  (n = this.cmdMgr)  ||  void 0   == =  n ? void 0 : n.receive(a.Out, i))  ||  this._eventSignal.dispatch(i)
}
this._mouseOverObj = void 0
}
if (!o) return;
this._mouseOverObj = o;
let l = this._createParam([e], t, i);
if (l.type = a.Over, o.controller) {

    this._log(`Interactor3D! controller - onMouseOver ${
        r
    }`);
const e = o.controller["compose" + a.Over + "param"];
e  &&  (l = e.call(o.controller, l))
}
o.onMouseOver  &&  (this._log(`Interactor3D! viewObj - onMouseOver ${
    r
}`), o.onMouseOver(l)), (null   == =  (s = this.cmdMgr)  ||  void 0   == =  s ? void 0 : s.receive(a.Over, l))  ||  this._eventSignal.dispatch(l)
}
_mousedownHandler(e, t) {

    let i = !1;
    if (!HSApp.App.getApp().is3DViewActive()) return i;
    const n = t.pickResults;
    if (0   == =  n.length) return i;
    const s = n[0].viewObject;
    return !i  &&  s.controller  &&  (i = s.controller.dispatch(a.Down, t.entity, t)), i
}
_mousemoveHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0   == =  n.length) return i;
    const s = n[0].viewObject;
    return !i  &&  s.controller  &&  (i = s.controller.dispatch(a.Move, t.entity, t)), i
}
_mouseupHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0   == =  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.onMouseUp  &&  (i = s.onMouseUp(t)), !i  &&  s  &&  s.controller  &&  (i = s.controller.dispatch(a.Up, t.entity, t)), i
}
_dragstartHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0   == =  n.length) return i;
    const s = n[0],
    o = s.viewObject;
    return !i  &&  o  &&  o.controller  &&  (i = o.controller.dispatch(a.DragStart, t.entity, t)), this.draggingViewObject = o, this.draggingIntersectPoint = s.point, this.orthCameraDraggingStartPoint = void 0, this._dragMoveEntityCenterPos  &&  this._setModelCenterToScreenPos(e), i
}
_dragmoveHandler(e, t) {

    var i;
    let n = !1;
    return this.draggingIntersectPoint ? ((null   == =  (i = this.draggingViewObject)  ||  void 0   == =  i ? void 0 : i.controller)  &&  (n = this.draggingViewObject.controller.dispatch(a.DragMove, t.entity, t)), n) : n
}
_draginteruptedHandler() {

    this.draggingViewObject = null, this.draggingIntersectPoint = null
}
_wheelHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0  ==  n.length) return i;
    const s = n[0].viewObject;
    return s ? (!i  &&  s  &&  s.controller  &&  (i = s.controller.dispatch(a.Wheel, t.entity, t)), i) : i
}
_dragendHandler(e, t) {

    let i = !1;
    return this.draggingViewObject  &&  this.draggingIntersectPoint ? (!i  &&  this.draggingViewObject  &&  this.draggingViewObject.controller  &&  (i = this.draggingViewObject.controller.dispatch(a.DragEnd, t.entity, t)), this.draggingViewObject = null, this.draggingIntersectPoint = null, i) : i
}
_clickHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0  ==  n.length) return this.context.controller.dispatch(a.Click, null, {

        entity: null,
        event: e
    }), i;
const s = n[0].viewObject;
return !i  &&  s  &&  s.controller  &&  (i = s.controller.dispatch(a.Click, t.entity, t)), n.shift(), i
}
_dblclickHandler(e, t) {

    let i = !1;
    const n = t.pickResults;
    if (0  ==  n.length) return i;
    const s = n[0].viewObject;
    return s  &&  s.ondblclick  &&  (i = s.ondblclick(t)), !i  &&  s  &&  s.controller  &&  (i = s.controller.dispatch(a.DBLClick, t.entity, t)), i
}
_createParam(e, t, i) {

    const n = {

        mouseOver: [],
        viewType: "3d"
    };
if (e.length > 0) {

    const i = e[0],
    s = i.viewObject,
    o = s ? s.entity : void 0,
    r = i.point,
    a = i.meshId,
    l = i.meshName,
    c = i.distance,
    h = r ? HSApp.View.T3d.Util.ViewSpaceToModelSpace(r) : {
    },
d = e.map((function(e) {

    return {

        viewObject: e.viewObject,
        intersect: e.point,
        normal: e.normal,
        distance: e.distance
    }
})),
u = this._getPickedLayer(e);
if (Object.assign(n, {

    entity: o,
    modelPos: h,
    meshId: a,
    meshName: l,
    mouseOver: d,
    position: [h.x, h.y, h.z],
    pickedLayer: u,
    event: t,
    distance: c
}), s.getExtraPickData) {

const e = s.getExtraPickData(a);
e  &&  Object.assign(n, {

    extOption: e
})
}
}
const s = this.canvas.selector.picker,
o = s.screenToCanvas(i.x, i.y),
a = s.canvasToXZPlanePoint(o.x, o.y, 0);
Object.assign(n, {

    groundPos: HSApp.View.T3d.Util.ViewSpaceToModelSpace(a)
});
const l = s.getRay(o.x, o.y);
Object.assign(n, {

    Ray: l
}), this.draggingViewObject  &&  !this.draggingViewObject.context  &&  this._draginteruptedHandler();
const c = this.draggingViewObject  ||  this.trackingViewObject;
if (c  &&  !c._disposed  &&  this.draggingIntersectPoint)
if (this.camera.entity.type   == =  r.HSCore.Model.CameraTypeEnum.OrthView) {

    this.orthCameraDraggingStartPoint  ||  (this.orthCameraDraggingStartPoint = l.mOrigin);
    const e = l.mOrigin.subtract(this.orthCameraDraggingStartPoint);
    Object.assign(n, {

        offset: e.asArray()
    })
} else {

let e = this.draggingIntersectPoint;
this._dragMoveEntityCenterPos  &&  this._entityCenterInScreenPos  &&  (e = HSApp.View.T3d.Util.ModelSpaceToViewSpace(this._dragMoveEntityCenterPos));
const t = s.getTargetingZ(o.x, o.y, e.y, e.x),
i = t.z - e.z,
r = s.getTargetingX(o.x, o.y, e.z, e.y) - e.x,
a = s.getTargetingY(o.x, o.y, e.z, e.x) - e.y;
Object.assign(n, {

    offset: [r, a, i],
    modelToScreen: HSApp.View.T3d.Util.ModelToScreenFactor(t, c.context)
})
}
return n
}
_calculatePickRayPos(e) {

    if (this._entityCenterInScreenPos  &&  this._dragStartMousePos) return {

        x: this._entityCenterInScreenPos.x + (e.clientX - this._dragStartMousePos.x),
        y: this._entityCenterInScreenPos.y + (e.clientY - this._dragStartMousePos.y)
    }
}
_setModelCenterToScreenPos(e) {

    this._dragStartMousePos = {

        x: e.clientX,
        y: e.clientY
    }, this._entityCenterInScreenPos = HSApp.View.T3d.Util.modelSpaceToScreenSpace(this._dragMoveEntityCenterPos, this.context, !1)
}
_filterPickResults(e, t, i) {

    var n;
    if (!(null   == =  (n = this.canvas)  ||  void 0   == =  n ? void 0 : n.selector.getSelectableLayers()).includes("rawwall")) return;
    const s = () => {

        var e, n;
        const s = null   == =  (e = this.canvas)  ||  void 0   == =  e ? void 0 : e.selector.context.camera,
        o = new u.Vector3,
        r = null   == =  (n = this.canvas)  ||  void 0   == =  n ? void 0 : n.selector.picker.screenToCanvas(t, i);
        o.set(r.x, r.y, .5), HSApp.View.T3d.Util.unprojectVector3ToCamera(o, s), o.subtractInPlace(s.getNode().getTranslation()).normalize();
        const a = (new THREE.Vector3).copy(o),
        l = (new THREE.Vector3).copy(s.getNode().getTranslation()),
        c = s.getNearPlane();
        return l.add(a.clone().multiplyScalar(c))
    };
if (e.length > 0) {

    const t = e[0].viewObject,
    i = t ? t.entity : void 0;
    if (!i  ||  !i.instanceOf(r.HSConstants.ModelClass.NgWall)) return;
    const n = HSApp.App.getApp().geometryManager.getGeometry(i),
    o = s();
    r.HSCore.Util.Math.isPointInPolygon({

        x: o.x,
        y: -o.z
    }, n.geometry)  &&  e.splice(0, 1)
}
}
_pick(e, t) {

    var i, n;
    const s = t.event;
    let o = {

        x: s.clientX,
        y: s.clientY
    },
r = [];
const a = null   == =  (i = this.canvas)  ||  void 0   == =  i ? void 0 : i.selector;
if (s.target   == =  (null   == =  (n = this.canvas)  ||  void 0   == =  n ? void 0 : n.context.domElement)  &&  !["wheel", "mouseout"].includes(s.type)) {

    if (this._entityCenterInScreenPos) {

        const e = this._calculatePickRayPos(s);
        e  &&  (o = e)
    }
o  &&  (r = a.pick(o.x, o.y, !0)  ||  [])
}
r = r  ||  [];
const l = r[0];
let c = l ? l.viewObject : void 0;
this._filterPickResults(r, o.x, o.y), this._pickResults = r, this._updateCurrentOver(l, s, o);
const h = {

    event: s,
    pickResults: r
};
let d = this._createParam(r, s, o);
if (c = this.draggingViewObject  ||  this.trackingViewObject  ||  c, c  &&  c.controller) {

    const t = c.controller["compose" + e + "param"];
    t  &&  (d = t.call(c.controller, d))
}
return Object.assign(h, d), h
}
_onmousedown(e, t) {

    var i;
    let n = super._onmousedown(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Down, t))  ||  this.environmentManager.receive(a.Down, t)  ||  this._mousedownHandler(e, t), n)
}
_onmouseup(e, t) {

    var i;
    let n = super._onmouseup(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Up, t))  ||  this.environmentManager.receive(a.Up, t)  ||  this._mouseupHandler(e, t), n)
}
_onmousemove(e, t) {

    var i;
    let n = super._onmousemove(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Move, t))  ||  this.environmentManager.receive(a.Move, t)  ||  this._mousemoveHandler(e, t), n)
}
_onmouseover(e, t) {

    var i;
    let n = super._onmouseover(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Out, t))  ||  this.environmentManager.receive(a.Out, t), n)
}
_onmouseout(e, t) {

    var i;
    let n = super._onmouseout(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Out, t))  ||  this.environmentManager.receive(a.Out, t), n)
}
_ondragstart(e, t) {

    var i;
    let n = super._ondragstart(e, t);
    const s = t.pickResults;
    if (s  &&  s.length > 0) {

        const e = s[0].viewObject;
        e  &&  e.onDragStart  &&  (n = e.onDragStart(t))
    }
if (n) return !0;
const o = [HSFPConstants.Environment.TPZZ, HSFPConstants.Environment.TPZZCabinet, HSFPConstants.Environment.FocusModeEnv, HSFPConstants.Environment.CandidateConfigureEnv].includes(HSApp.App.getApp().environmentManager.activeEnvironmentId);
return n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragStart, t))  ||  this.environmentManager.receive(a.DragStart, t)  ||  this._dragstartHandler(e, t)  ||  (!o  ||  o  &&  !t.event.shiftKey)  &&  this.camera.ondragstart(e, t), n
}
_ondragend(e, t) {

    var i;
    let n = super._ondragend(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragEnd, t))  ||  this.environmentManager.receive(a.DragEnd, t)  ||  this._dragendHandler(e, t)  ||  this.camera.ondragend(e), n)
}
_ondragmove(e, t) {

    var i;
    let n = super._ondragmove(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DragMove, t))  ||  this.environmentManager.receive(a.DragMove, t)  ||  this._dragmoveHandler(e, t)  ||  this.camera.ondragmove(e), n)
}
_onclick(e, t) {

    var i;
    let n = super._onclick(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Click, t))  ||  this.environmentManager.receive(a.Click, t)  ||  this._clickHandler(e, t), n)
}
_ondblclick(e, t) {

    var i;
    let n = super._onclick(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.DBLClick, t))  ||  this.environmentManager.receive(a.DBLClick, t)  ||  this._dblclickHandler(e, t), n)
}
_onwheel(e, t) {

    var i;
    let n = super._onwheel(e, t);
    return !!n  ||  (n = (null   == =  (i = this.cmdMgr)  ||  void 0   == =  i ? void 0 : i.receive(a.Wheel, {

        event: e
    }))  ||  this.environmentManager.receive(a.Wheel, t)  ||  this._wheelHandler(e, t)  ||  this.camera.onmousewheel(e), n)
}
_getPickedLayer(e) {

    let t;
    const i = HSApp.App.getApp().floorplan.scene;
    for (const n of e) {

        const e = n.viewObject;
        if (!e) continue;
        const s = e.entity;
        if (!s) continue;
        const o = r.HSCore.Util.Layer.getEntityLayer(s);
        if (o  &&  o  ! ==   i.previewLayer) {

            t = o;
            break
        }
}
if (!t) {

    const e = this.draggingViewObject  ||  this.trackingViewObject;
    t = e  &&  e.entity ? r.HSCore.Util.Layer.getEntityLayer(e.entity) : i.activeLayer
}
return t
}
}
class g {

    constructor(e) {

        this._isMouseDown = !1, this._isDragging = !1, this._isMoving = !1, this._interactor = e, this.onNewAnimationFrameEnd = this.onNewAnimationFrameEnd.bind(this), HSApp.Util.UserAgent.isMAC()  &&  HSApp.App.getApp().signalNewAnimationFrameEnd.listen(this.onNewAnimationFrameEnd)
    }
get interactor() {

    return this._interactor
}
bind(e, t) {

    this._interactor.bind(e, t)
}
unbind(e) {

    this._interactor.unbind(e)
}
setTrackingEntity(e) {

    this._interactor.setTrackingEntity(e)
}
setDragMoveEntityCenterPos(e) {

    this._interactor.setDragMoveEntityCenterPos(e)
}
_needClick(e) {

    return !!this._downEventScreenPt  &&  Math.abs(this._downEventScreenPt.x - e.event.screenX) < 3  &&  Math.abs(this._downEventScreenPt.y - e.event.screenY) < 3
}
_isPositionChanged(e) {

    return !!this._downEvent  &&  (Math.abs(this._downEvent.event.screenX - e.event.screenX) > 1  ||  Math.abs(this._downEvent.event.screenY - e.event.screenY) > 1)
}
onmousedown(e) {

    return this._isMouseDown = !0, this._downEvent = e, this._downEventScreenPt = {

        x: e.event.screenX,
        y: e.event.screenY
    }, this._interactor.onmousedown(e)
}
onmouseup(e) {

    if (this._isDragging) return this._interactor.ondragmove(e), this.ondragend(e);
    this._isMouseDown = !1;
    const t = this._interactor.onmouseup(e);
    return !t  &&  e.event  &&  2   == =  e.event.button  &&  this._needClick(e)  &&  HSApp.Util.UserAgent.isMAC()  &&  (this._rclickEvent = e), this._downEvent = void 0, t
}
onNewAnimationFrameEnd() {

    this._handleRightClickForMac()
}
_handleRightClickForMac() {

    this._rclickEvent  &&  (this._interactor.onclick(this._rclickEvent), this._rclickEvent = void 0)
}
onmousemove(e) {

    return this._isDragging ? this._interactor.ondragmove(e) : !this._isDragging  &&  this._isMouseDown  &&  this._isPositionChanged(e) ? (this._isDragging = !0, this._interactor.ondragstart(this._downEvent  ||  e), this._interactor.ondragmove(e)) : this._interactor.onmousemove(e)
}
onmouseover(e) {

    return this._interactor.onmouseover(e)
}
onmouseout(e) {

    return this._interactor.onmouseout(e)
}
ondragstart(e) {

    if (!this._isDragging) return this._isMouseDown ? (this._isDragging = !0, this._interactor.ondragstart(e)) : (this._isMouseDown = !0, this._interactor.onmousedown(e))
}
ondragend(e) {

    let t = !1;
    return this._isDragging  &&  (this._isDragging = !1, t = this._interactor.ondragend(e)), this._isMouseDown  &&  (this._isMouseDown = !1, this._interactor.onmouseup(e)), this._needClick(e)  &&  this._interactor.onclick(e), this._downEvent = void 0, t
}
ondragmove(e) {

    if (this._isMouseDown) return this._isDragging  ||  (this._isDragging = !0, this._interactor.ondragstart(this._downEvent  ||  e)), this._interactor.ondragmove(e)
}
onclick(e) {

    const t = this._needClick(e);
    return this._downEventScreenPt = void 0, !!t  &&  this._interactor.onclick(e)
}
ondblclick(e) {

    return this._interactor.ondblclick(e)
}
onwheel(e) {

    return this._interactor.onwheel(e)
}
reset() {

    this._interactor.reset(), this._isDragging = !1, this._isMouseDown = !1, this._isMoving = !1, this._rclickEvent = void 0
}
}
const m = new class {

    constructor() {
    }
get mouse2d() {

    const e = HSApp.App.getApp().getMain2DView();
    return e ? e.mouse : void 0
}
get mouse3d() {

    const e = HSApp.App.getApp().getMain3DView();
    return e ? e.mouse : void 0
}
get mouseAux2d() {

    const e = HSApp.App.getApp(),
    t = e.getAux2DView  &&  e.getAux2DView();
    return t ? t.mouse : void 0
}
get mouseAux3d() {

    const e = HSApp.App.getApp(),
    t = e.getAux3DView  &&  e.getAux3DView();
    return t ? t.mouse : void 0
}
createMouse(e) {

    return new g(e)
}
bind(e, t) {

    var i, n;
    null   == =  (i = this.mouse2d)  ||  void 0   == =  i  ||  i.bind(e, t), null   == =  (n = this.mouse3d)  ||  void 0   == =  n  ||  n.bind(e, t), this.mouseAux3d  &&  this.mouseAux3d.bind(e, t), this.mouseAux2d  &&  this.mouseAux2d.bind(e, t)
}
unbind(e) {

    var t, i;
    null   == =  (t = this.mouse2d)  ||  void 0   == =  t  ||  t.unbind(e), null   == =  (i = this.mouse3d)  ||  void 0   == =  i  ||  i.unbind(e), this.mouseAux3d  &&  this.mouseAux3d.unbind(e), this.mouseAux2d  &&  this.mouseAux2d.unbind(e)
}
init() {
}
};
class f {

    constructor() {

        this._eventHooks = new Map, this._eventSignal = new r.HSCore.Util.Signal(this)
    }
get canvas() {
}
bind(e, t) {

    this.unbind(e);
    let i = this._eventHooks.get(e);
    i  ||  (i = new r.HSCore.Util.SignalHook(e), this._eventHooks.set(e, i), i.listen(this._eventSignal, t, e))
}
unbind(e) {

    const t = this._eventHooks.get(e);
    t  &&  (t.unlistenGroup(e), this._eventHooks.delete(e))
}
_log(e) {
}
_onkeydown(e) {

    return this._log("Interactor! onkeydown"), !1
}
_onkeyup(e) {

    return this._log("Interactor! onkeyup"), !1
}
_onkeypress(e) {

    return this._log("Interactor! onkeypress"), !1
}
getSelectedContent() {

    var e;
    const t = null   == =  (e = this.canvas)  ||  void 0   == =  e ? void 0 : e.context.hscanvas.displayList;
    if (!t) return;
    const i = HSApp.App.getApp().selectionManager.selected()[0];
    if (!i  ||  !(i instanceof r.HSCore.Model.Content  ||  i instanceof r.HSCore.Model.Light  ||  i instanceof r.HSCore.Model.LightGroup  ||  i instanceof r.HSCore.Model.Group)) return;
    let n = t[i.id];
    if (i.targetEnabled) {

        const e = HSApp.App.getApp().selectionManager.selected(!1)[0];
        n = e ? e.viewObject : void 0
    }
return n
}
}
const y = f;
Object.values(l).forEach((e => {

    f.prototype["on" + e] = function(t) {

        const i = this["_on" + e];
        i  &&  i.call(this, t.event)  ||  t.callback  &&  t.callback()  ||  this._eventSignal.dispatch({

            type: e,
            event: t.event
        })
}
}));
class C extends y {

    constructor() {

        super()
    }
get canvas() {

    return this._canvas  ||  (this._canvas = HSApp.App.getApp().getMain3DView()), this._canvas
}
get camera() {

    return this.canvas.context.viewControl
}
_onkeydown(e) {

    let t;
    return this.getSelectedContent()  &&  (t = this.getSelectedContent().controller), super._onkeydown(e)  ||  !!t  &&  t.onkeydown(e)  ||  this.camera.onkeydown(e)
}
_onkeyup(e) {

    let t;
    return this.getSelectedContent()  &&  (t = this.getSelectedContent().controller), super._onkeyup(e)  ||  !!t  &&  t.onkeyup(e)  ||  this.camera.onkeyup(e)
}
_onkeypress(e) {

    return super._onkeypress(e)
}
}
class S extends y {

    constructor() {

        super()
    }
get canvas() {

    return this._canvas  ||  (this._canvas = HSApp.App.getApp().getMain2DView()), this._canvas
}
get camera() {

    var e, t;
    return null   == =  (t = null   == =  (e = this.canvas)  ||  void 0   == =  e ? void 0 : e.camera)  ||  void 0   == =  t ? void 0 : t.controller
}
_onkeydown(e) {

    var t;
    let i;
    const n = this.getSelectedContent();
    return n  &&  (i = n.controller), super._onkeydown(e)  ||  !!i  &&  i.onkeydown(e)  ||  (null   == =  (t = this.camera)  ||  void 0   == =  t ? void 0 : t.onkeydown(e))
}
_onkeyup(e) {

    var t;
    let i;
    const n = this.getSelectedContent();
    return n  &&  (i = n.controller), super._onkeyup(e)  ||  !!i  &&  i.onkeyup(e)  ||  (null   == =  (t = this.camera)  ||  void 0   == =  t ? void 0 : t.onkeyup(e))
}
}
class _ {

    constructor(e) {

        this._interactor = e
    }
bind(e, t) {

    this._interactor.bind(e, t)
}
unbind(e) {

    this._interactor.bind(e)
}
onkeydown(e) {

    return this._interactor.onkeydown(e)
}
onkeyup(e) {

    return this._interactor.onkeyup(e)
}
onkeypress(e) {

    return this._interactor.onkeypress(e)
}
}
const M = new class {

    constructor() {

        this._keyboard3d = new _(new C), this._keyboard2d = new _(new S)
    }
bind(e, t) {

    this.keyboard3d.bind(e, t)
}
unbind(e) {

    this.keyboard3d.bind(e)
}
isArrowKey(e) {

    return 38   == =  e  ||  87   == =  e  ||  37   == =  e  ||  65   == =  e  ||  40   == =  e  ||  83   == =  e  ||  39   == =  e  ||  68   == =  e  ||  81   == =  e  ||  69   == =  e  ||  190   == =  e  ||  191   == =  e
}
isPureArrowKey(e) {

    return 38   == =  e  ||  37   == =  e  ||  40   == =  e  ||  39   == =  e
}
get keyboard3D() {

    return this._keyboard3d
}
get keyboard2D() {

    return this._keyboard2d
}
},
v = M.keyboard3D,
E = M.keyboard2D;
return o
})(),
e.exports = n(i(635589), i(367441))
}
