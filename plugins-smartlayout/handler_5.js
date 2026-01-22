/**
 * Module: Handler
 * Original ID: 529031
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(635589),
l = n(753966),
s = n(518193);
t.Handler = function() {

    return (0, i.default)((function e(t) {

        var n = this;
        (0, a.default)(this, e), this.app = void 0, this.thumbnailViewHandler = void 0, this.signalHook = void 0, this.viewBox = void 0, this.switch2DViewTimers = void 0, this.signalResizeWidgetChanged = void 0, this.on3DViewModeChanged = function(e) {

            var t, o;
            if (null   == =  (t = n.thumbnailViewHandler)  ||  void 0   == =  t  ||  t.updateSwitch3DViewBtn(), e.data.newViewMode   == =  s.HSApp.View.ViewModeEnum.Elevation) {

                var a, i = n.app.is3DViewActive();
                if (i) null   == =  (a = n.thumbnailViewHandler)  ||  void 0   == =  a  ||  a.fit2DView();
                null   == =  (o = n.thumbnailViewHandler)  ||  void 0   == =  o  ||  o.updateShowExitElevationBtn(i)
            } else {

            var r;
            null   == =  (r = n.thumbnailViewHandler)  ||  void 0   == =  r  ||  r.updateShowExitElevationBtn(!1)
        }
}, this.signalHook = new r.HSCore.Util.SignalHook(this), this.switch2DViewTimers = [], this.signalResizeWidgetChanged = t.signalResizeWidgetChanged
}), [{

    key: "getSize",
    value: function() {

        var e;
        return null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e ? void 0 : e.size
    }
}, {

key: "init",
value: function(e) {

    var t = this;
    this.app = e, this.initEditorContainer(), this.thumbnailViewHandler = new l.ThumbnailViewHandler(document.querySelector(".resizewidgetcontainer")), this.thumbnailViewHandler.render((function() {

        var e;
        null   == =  (e = t.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.initLayout(), t.updateView()
    })), this.initEvent(), this.initSignal()
}
}, {

key: "initEditorContainer",
value: function() {

    var e = document.getElementById("editor"),
    t = document.createElement("div");
    t.classList.add("editor2dContainer"), t.appendChild(document.getElementById("editor2d")), t.appendChild(document.getElementById("aux2d"));
    var n = document.createElement("div");
    n.classList.add("editor3dContainer"), n.appendChild(document.getElementById("editor3d")), n.appendChild(document.getElementById("aux3d"));
    var o = document.createElement("div");
    o.classList.add("resizewidgetcontainer"), null  ==  e  ||  e.appendChild(t), null  ==  e  ||  e.appendChild(n), null  ==  e  ||  e.appendChild(o), this.app.getAux2DView().hide()
}
}, {

key: "initSignal",
value: function() {

    this.signalHook.listen(this.app.signalPrimaryViewModeChanged, this.onPrimaryViewModeChanged).listen(this.app.signal3DViewModeChanged, this.on3DViewModeChanged).listen(this.app.signalEnvironmentActivated, this.onEnvironmentActivated).listen(this.app.appSettings.signalValueChanged, this.onAppSettingsValueChanged).listen(this.app.signalViewActivated, this.onViewActivated).listen(this.app.signalEnvironmentResumed, this.onEnvironmentResumed)
}
}, {

key: "clearAll2dTimers",
value: function() {

    this.switch2DViewTimers.forEach((function(e) {

        e  &&  clearTimeout(e)
    })), this.switch2DViewTimers = []
}
}, {

key: "onPrimaryViewModeChanged",
value: function(e) {

    var t;
    this.app.activeEnvironment.viewMode3D   == =  s.HSApp.View.ViewModeEnum.Elevation  &&  e.data.newViewMode  ! ==   s.HSApp.View.ViewModeEnum.Elevation ? null   == =  (t = this.thumbnailViewHandler)  ||  void 0   == =  t  ||  t.onExitElevation() : this.on3DViewModeChanged(e)
}
}, {

key: "onEnvironmentActivated",
value: function(e) {

    var t, n, o = this.app.activeEnvironment.supportSingleRoomMode();
    null   == =  (t = this.thumbnailViewHandler)  ||  void 0   == =  t  ||  t.updateShowSingleRoomModeBtn(o);
    var a, i = e.data.newEnvironmentId;
    !i  ||  i  ! ==   HSFPConstants.Environment.Render  ||  null  ! ==   (n = this.thumbnailViewHandler)  &&  void 0  ! ==   n  &&  n.getToggleModalShowStatus()  ||  (null   == =  (a = this.thumbnailViewHandler)  ||  void 0   == =  a  ||  a.toggleModalShow(!1))
}
}, {

key: "onAppSettingsValueChanged",
value: function(e) {

    var t;
    "isSingleRoomMode"   == =  e.data.fieldName  &&  (null   == =  (t = this.thumbnailViewHandler)  ||  void 0   == =  t  ||  t.updateSingleRoomMode(e.data.value))
}
}, {

key: "onViewActivated",
value: function(e) {

    this.updateView()
}
}, {

key: "onEnvironmentResumed",
value: function(e) {

    var t, n = this.app.activeEnvironment.supportSingleRoomMode();
    null   == =  (t = this.thumbnailViewHandler)  ||  void 0   == =  t  ||  t.updateShowSingleRoomModeBtn(n)
}
}, {

key: "animateHide",
value: function() {

    var e, t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this.app.is2DViewActive() ? this.app.getActive3DView().hide() : this.app.getActive2DView().hide(), null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.hide({

        enableUpdate: t
    })
}
}, {

key: "animateShow",
value: function() {

    var e, t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    this.app.is2DViewActive() ? this.app.getActive3DView().show({

        focus: !1
    }) : this.app.getActive2DView().show({

    focus: !1
}), null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.show({

enableUpdate: t
})
}
}, {

key: "uiHide",
value: function() {

    var e, t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.hide({

        enableUpdate: t
    })
}
}, {

key: "uiShow",
value: function() {

    var e, t = !(arguments.length > 0  &&  void 0  ! ==   arguments[0])  ||  arguments[0];
    null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.show({

        enableUpdate: t
    })
}
}, {

key: "enterSimpleMode",
value: function() {

    var e;
    null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.updateSimpleMode(!0)
}
}, {

key: "exitSimpleMode",
value: function() {

    var e;
    null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.updateSimpleMode(!1)
}
}, {

key: "changeZIndex",
value: function(e, t) {

    var n;
    null   == =  (n = this.thumbnailViewHandler)  ||  void 0   == =  n  ||  n.changeZIndex(e, t)
}
}, {

key: "updateView",
value: function(e) {

    var t, n = this,
    o = this.app;
    if (e  &&  e.data  &&  (t = e.data.oldView), o.is3DViewActive()) {

        var a;
        null   == =  (a = this.thumbnailViewHandler)  ||  void 0   == =  a  ||  a.switchThumbnailView("2d", (function() {

            n.switch2DViewTimers.push(window.setTimeout((function() {

                var e;
                null   == =  (e = n.thumbnailViewHandler)  ||  void 0   == =  e  ||  e.fit2DView(!0)
            })))
    }));
var i = o.getActive2DView();
i  &&  (t  ! ==   i  ||  e.disableViewboxUpdate  ||  (this.viewBox = i.getViewBox()))
} else {

var r;
null   == =  (r = this.thumbnailViewHandler)  ||  void 0   == =  r  ||  r.switchThumbnailView("3d", (function() {

    var e = n.app.getActive2DView();
    n.clearAll2dTimers(), e  &&  (n.viewBox ? (e.resize(window.innerWidth, window.innerHeight), e.setViewBox(n.viewBox.x, n.viewBox.y, n.viewBox.width, n.viewBox.height)) : e.fit())
}))
}
this.updateUI(), this.app.isMain3DViewActive() ? this.signalResizeWidgetChanged.dispatch({

    viewerType: this.app.getMain3DView().name
}) : this.app.isMain2DViewActive()  &&  this.signalResizeWidgetChanged.dispatch({

viewerType: this.app.getMain2DView().name
})
}
}, {

key: "updateUI",
value: function() {

    var e = this.app.getMain2DView();
    e  &&  e.displayLayers  &&  e.displayLayers.background  &&  e.displayLayers.background.style("opacity", 1), this.app.getActive3DView()  &&  this.app.getActive3DView().onSizeChange()
}
}, {

key: "initEvent",
value: function() {

    var e = this,
    t = this.app;
    site.signalWindowResizeEnd.listen((function(n) {

        var o = n.data;
        n.target  &&  (t.is3DViewActive() ? (t.getActive3DView().onSizeChange(), e.viewBox = void 0) : t.getActive2DView().fit()), o.stopPropagation()
    }), this)
}
}, {

key: "foldResizeWidget",
value: function() {

    var e, t;
    null   == =  (e = this.thumbnailViewHandler)  ||  void 0   == =  e  ||  null   == =  (e = e.thumbnailModal)  ||  void 0   == =  e  ||  e.toggleModalShow(!0), null   == =  (t = this.thumbnailViewHandler)  ||  void 0   == =  t  ||  null   == =  (t = t.thumbnailModal)  ||  void 0   == =  t  ||  t.showToggleModalBtn(!0)
}
}])
}()
}
