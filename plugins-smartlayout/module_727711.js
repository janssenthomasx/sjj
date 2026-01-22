/**
 * Module: module_727711
 * Original ID: 727711
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = {

    app: null,
    twoDCanvasController: {

        app: null,
        isMouseDown: !1,
        downPoint: {
        },
    onMouseMove: function(e) {

        var t = e.data.twoDCanvasController,
        n = t.app.getActive2DView(),
        o = n.context;
        if (t.isMouseDown) {

            var a = e.pageX - t.downPoint.x,
            i = e.pageY - t.downPoint.y;
            n.pan(a, i),
            o._lastMoveDelta = [a,
                i],
            $(this).css({

                cursor: HSApp.View.CursorEnum.grabbing
            })
    }
},
onMouseDown: function(e) {

    var t = e.data.twoDCanvasController,
    o = t.app.getActive2DView().context;
    t.isMouseDown = !0,
    t.downPoint.x = e.pageX,
    t.downPoint.y = e.pageY,
    o._lastMoveDelta = [0,
        0],
    n._$().css({

        cursor: HSApp.View.CursorEnum.grabbing
    })
},
onMouseUp: function(e) {

    var t = e.data.twoDCanvasController,
    o = t.app.getActive2DView().context;
    t.isMouseDown = !1,
    delete o._lastMoveDelta,
    n._$().css({

        cursor: HSApp.View.CursorEnum.grab
    }),
$("body").css({

    cursor: "default"
})
},
onMouseWheel: function(e) {

    var t = e.data.twoDCanvasController.app.getActive2DView(),
    n = e.originalEvent.wheelDelta / 120,
    o = e.clientX,
    a = e.clientY;
    t.zoom(n, o, a)
},
init: function() {

    this.app = n.app
},
show: function() {

    var e = this;
    $("body").bind("mousemove", {

        twoDCanvasController: e
    }, e.onMouseMove),
$("body").bind("mouseup", {

    twoDCanvasController: e
}, e.onMouseUp),
n._$().bind("mousedown", {

    twoDCanvasController: e
}, e.onMouseDown),
$("body").bind("mousewheel", {

    twoDCanvasController: e
}, e.onMouseWheel),
e.app.floorplan.active_camera.setFlagOn(HSCore.Model.CameraFlagEnum.toggleOff)
},
hide: function() {

    var e = this;
    $("body").unbind("mousemove", e.onMouseMove),
    $("body").unbind("mouseup", e.onMouseUp),
    n._$().unbind("mousedown", e.onMouseDown),
    $("body").unbind("mousewheel", e.onMouseWheel),
    e.app.floorplan.active_camera.setFlagOff(HSCore.Model.CameraFlagEnum.toggleOff)
}
},
threeDCanvasController: {

    canvas: null,
    init: function() {

        this.canvas = n.app.getActive3DView()
    },
show: function() {

    var e = this;
    e.canvas.setOptions({

        hideCameraMovementIndicators: !0
    }),
$(document).bind("keydown", {

    threeDCanvasController: e
}, e.onKeyDownHandler),
$(document).bind("keyup", {

    threeDCanvasController: e
}, e.onKeyUpHandler),
$("body").bind("mousemove", {

    threeDCanvasController: e
}, e.onMouseMove),
$("body").bind("mouseup", {

    threeDCanvasController: e
}, e.onMouseUp),
n._$().bind("mousedown", {

    threeDCanvasController: e
}, e.onMouseDown)
},
hide: function() {

    var e = this;
    e.canvas.setOptions({

        hideCameraMovementIndicators: !1
    }),
$(document).unbind("keydown", e.onKeyDownHandler),
$(document).unbind("keyup", e.onKeyUpHandler),
$("body").unbind("mousemove", e.onMouseMove),
$("body").unbind("mouseup", e.onMouseUp),
n._$().unbind("mousedown", e.onMouseDown)
},
isMouseDown: !1,
onMouseMove: function(e) {

    var t = e.data.threeDCanvasController;
    t.canvas;
    if (t.isMouseDown) {

        var n = new Event("mousemove");
        n.pageX = e.pageX,
        n.pageY = e.pageY,
        t.canvas.context.domElement.dispatchEvent(n),
        $(this).css({

            cursor: HSApp.View.CursorEnum.grabbing
        })
}
},
onMouseUp: function(e) {

    var t = e.data.threeDCanvasController,
    o = t.canvas;
    t.isMouseDown = !1;
    var a = new Event("mouseup");
    a.pageX = e.pageX,
    a.pageY = e.pageY,
    a.which = e.which,
    o.context.domElement.dispatchEvent(a),
    n._$().css({

        cursor: HSApp.View.CursorEnum.grab
    }),
$("body").css({

    cursor: "default"
})
},
onMouseDown: function(e) {

    var t = e.data.threeDCanvasController,
    n = t.canvas;
    t.isMouseDown = !0;
    var o = new Event("mousedown");
    o.pageX = e.pageX,
    o.pageY = e.pageY,
    o.which = e.which,
    n.context.domElement.dispatchEvent(o),
    $(e.currentTarget).css({

        cursor: HSApp.View.CursorEnum.grabbing
    })
},
onKeyDownHandler: function(e) {

    var t = e.data.threeDCanvasController.canvas,
    n = new Event("keydown");
    n.keyCode = e.keyCode,
    t.context.domElement.dispatchEvent(n)
},
onKeyUpHandler: function(e) {

    var t = e.data.threeDCanvasController.canvas,
    n = new Event("keyup");
    n.keyCode = e.keyCode,
    t.context.domElement.dispatchEvent(n)
}
},
switch: function() {

    this.app.is3DViewActive() ? (this.threeDCanvasController.hide(), this.twoDCanvasController.show()) : this.app.is2DViewActive()  &&  (this.twoDCanvasController.hide(), this.threeDCanvasController.show())
},
init: function() {

    this.app = HSApp.App.getApp(),
    this.twoDCanvasController.init(),
    this.threeDCanvasController.init()
},
show: function() {

    this.getController().show(),
    this._$().show()
},
getController: function() {

    return this.app.is3DViewActive() ? this.threeDCanvasController : this.app.is2DViewActive() ? this.twoDCanvasController : void 0
},
hide: function() {

    this.threeDCanvasController.hide(),
    this.twoDCanvasController.hide(),
    this._$().hide()
},
updateUIByData: function(e, t, n, o) {

    this._$().css({

        width: n,
        height: o,
        left: e,
        top: t
    })
},
_$: function(e) {

    return e ? this._$().find(e) : $("#editor .resizablePart .canvasController")
}
};
t.default = n
}
