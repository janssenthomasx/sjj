/**
 * Module: a
 * Original ID: 14
 * Exports: a, b
 */

function(e, t, n) {

    "use strict";
    (function(e) {

        n.d(t, "b", (function() {

            return b
        }
)),
n.d(t, "b", (function() {

    return b
}
));
var r = Math.PI / 180;
const i = void 0  ! ==   e ? e : "undefined"  !=  typeof window ? window : "undefined"  !=  typeof WorkerGlobalScope ? self : {
}
, b = {

    _global: i,
    version: "8.3.2",
    isBrowser: "undefined"  !=  typeof window  &&  ("[object Window]"   == =  {
    }.toString.call(window)  ||  "[object global]"   == =  {
}.toString.call(window)),
isUnminified: /param/.test(function(e) {
}
.toString()),
dblClickWindow: 400,
getAngle: e=>b.angleDeg ? e * r : e,
enableTrace: !1,
pointerEventsEnabled: !0,
autoDrawEnabled: !0,
hitOnDragEnabled: !1,
capturePointerEventsEnabled: !1,
_mouseListenClick: !1,
_touchListenClick: !1,
_pointerListenClick: !1,
_mouseInDblClickWindow: !1,
_touchInDblClickWindow: !1,
_pointerInDblClickWindow: !1,
_mouseDblClickPointerId: null,
_touchDblClickPointerId: null,
_pointerDblClickPointerId: null,
pixelRatio: "undefined"  !=  typeof window  &&  window.devicePixelRatio  ||  1,
dragDistance: 3,
angleDeg: !0,
showWarnings: !0,
dragButtons: [0, 1],
isDragging: ()=>b.DD.isDragging,
isDragReady: ()=>!!b.DD.node,
document: i.document,
_injectGlobal(e) {

    i.Konva = e
}
}
, b = e=>{

    b[e.prototype.getClassName()] = e
}
;
b._injectGlobal(b)
}
).call(this, n(125))
}
