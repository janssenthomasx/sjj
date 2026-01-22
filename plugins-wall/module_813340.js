/**
 * Module: module_813340
 * Original ID: 813340
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
o = i(n(684190)),
r = i(n(999944)),
l = n(655051);

function s(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function c(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? s(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : s(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
var u = n(190278).CmdCreateFreeformNGWall;
t.default = function() {

    return (0, r.default)((function e(t) {

        (0, o.default)(this, e), this._app = t.app, this._userinputPlugin = t.userInputPlugin, this._enable = !0, this.actions = t.actions, this._registerDefaultHotkey(), this._bindEvents()
    }), [{

        key: "registerHotkey",
        value: function(e, t, n) {

            this._app.hotkey.registerHotkey(e, t, n)
        }
}, {

key: "unregisterHotkey",
value: function(e, t, n) {

    this._app.hotkey.unregisterHotkey(e, t, n)
}
}, {

key: "enabled",
value: function() {

    return this._enable
}
}, {

key: "_registerDefaultHotkey",
value: function() {

    var e = this,
    t = this._app.hotkey;
    [{

            hotkey: "delete",
            action: this.actions.deleteSelectedItems,
            options: {

                description: "删除"
            }
    }, {

    hotkey: "backspace",
    action: this.actions.deleteSelectedItems,
    options: {

        description: "删除"
    }
}, {

hotkey: {

    win: "ctrl+d",
    mac: "meta+d"
},
action: this.actions.duplicate,
options: {

    description: "复制",
    group: HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

hotkey: {

    win: "ctrl+equals",
    mac: "meta+equals"
},
action: this.actions.zoomIn,
options: {

    description: "放大"
}
}, {

hotkey: {

    win: "ctrl+num-plus",
    mac: "meta+num-plus"
},
action: this.actions.zoomIn,
options: {

    description: "放大"
}
}, {

hotkey: {

    win: "ctrl+dash",
    mac: "meta+dash"
},
action: this.actions.zoomOut,
options: {

    description: "缩小"
}
}, {

hotkey: {

    win: "ctrl+num-minus",
    mac: "meta+num-minus"
},
action: this.actions.zoomOut,
options: {

    description: "缩小"
}
}, {

hotkey: {

    win: "ctrl+0",
    mac: "meta+0"
},
action: this.actions.fitDes,
options: {

    description: "适应画布"
}
}, {

hotkey: {

    win: "ctrl+num-0",
    mac: "meta+num-0"
},
action: this.actions.fitDes,
options: {

    description: "适应画布"
}
}, {

hotkey: "esc",
action: this.actions.quit,
options: {

    description: "取消"
}
}, {

hotkey: "tab",
action: this.actions.switchActiveView,
options: {

    description: "切换视图",
    group: HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

hotkey: {

    win: "ctrl+p",
    mac: "meta+p"
},
action: this.actions.switch3DViewMode,
options: {

    description: "切换到3D视图",
    group: HSFPConstants.LogGroupTypes.ViewOperation
}
}, {

hotkey: {

    win: "ctrl+9",
    mac: "meta+9"
},
action: this.actions.fitEntity,
options: {

    description: "居中目标物"
}
}, {

hotkey: "z",
action: this.actions.fitCameraToEntity,
options: {

    description: "3D/漫游视图下居中目标物"
}
}, {

hotkey: "space",
action: this.actions.rotateCamera,
options: {

    description: "旋转相机"
}
}, {

hotkey: "space",
action: this.actions.rotatePattern,
options: {

    description: "旋转铺法",
    group: HSFPConstants.LogGroupTypes.FaceOperation
}
}].forEach((function(n) {

t.registerHotkey(n.hotkey, (function(t) {

    e.actions.enabled()  &&  n.action()  &&  e._pauseEvent(t)
}), c(c({
}, n.options), {
}, {

global: !0
}))
})), t.registerHotkey({

win: "f8",
mac: "f8"
}, this._toggleOrthoMode.bind(this), {

global: !0
}), $(document).bind("keydown", "ctrl", this._wallFlipping.bind(this)), $(document).bind("keydown", "f2", this._autoWallWidth.bind(this))
}
}, {

key: "_bindEvents",
value: function() {

    this._app.floorplan.signalFlagChanged.listen(this._onFlagChanged, this)
}
}, {

key: "_onFlagChanged",
value: function(e) {

    var t = e.target;
    t.isFlagOn(HSCore.Model.EntityFlagEnum.unselectable)  ||  t.isFlagOn(HSCore.Model.EntityFlagEnum.freezed) ? this._enable = !1 : this._enable = !0
}
}, {

key: "_pauseEvent",
value: function(e) {

    e.stopPropagation(), e.preventDefault()
}
}, {

key: "_wallFlipping",
value: function(e) {

    if (17   == =  e.keyCode) {

        var t = this._app.cmdManager.current,
        n = this._app.activeView.gizmoManager;
        if (t instanceof u) {

            var i = n._items.find((function(e) {

                return e instanceof l.CreateFreeformWall
            }));
        i  &&  i.wallFlipping()
    }
}
}
}, {

key: "_autoWallWidth",
value: function(e) {

    if (113   == =  e.keyCode) {

        var t = document.getElementsByClassName("autoWallWidthRadioBtn"),
        n = t  &&  t.length > 0  &&  t[0].getElementsByTagName("li");
        n  &&  n.length > 0  &&  n[0].click()
    }
}
}, {

key: "_toggleOrthoMode",
value: function(e) {

    if (this.enabled()) {

        var t = document.getElementsByClassName("orthoModePropertyBar"),
        n = t  &&  t.length > 0  &&  t[0].getElementsByClassName("svgIconContainer");
        n  &&  n.length > 0  &&  n[0].click(), this._pauseEvent(e)
    }
}
}])
}()
}
