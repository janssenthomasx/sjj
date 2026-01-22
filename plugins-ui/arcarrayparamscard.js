/**
 * Module: ArcArrayParamsCard
 * Original ID: 665508
 * Exports: ArcArrayParamsCard
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ArcArrayParamsCard = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(304883)),
u = n(500992);
n(591577);
var d = n(518193);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.ArcArrayParamsCard = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).angleInputRef = void 0,
        n.numberInputRef = void 0,
        n.selectAngle = void 0,
        n.debounceSelectInput = void 0,
        n.position = void 0,
        n.constrainId = void 0,
        n.angleInputRef,
        n.numberInputRef,
        n.selectAngle = !0,
        n.position = e.data.position,
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = document.getElementById("arc-array-params-setting-container"),
            n = d.HSApp.App.getApp().layoutMgr;
            this.props.data.position ? this.positionChange(this.props.data.position) : (this.updatePosition(), t  &&  (n.register("arcArraySetting", t), this.constrainId = n.addConstrain("CatalogLib", "arcArraySetting", (function(t) {

                return e.updatePosition()
            })), this.constrainId = n.addConstrain("PropertyBar", "arcArraySetting", (function(t) {

            return e.updatePosition()
        })), this.constrainId = n.addConstrain("ThumbnailView", "arcArraySetting", (function(t) {

        return e.updatePosition()
    })), this.constrainId = n.addConstrain("Window", "arcArraySetting", (function(t) {

    return e.updatePosition()
})), n.update("arcArraySetting", {

display: "block"
})))
}
}, {

key: "updatePosition",
value: function() {

    var e = d.HSApp.App.getApp().layoutMgr,
    t = e.getPosition("CatalogLib"),
    n = e.getPosition("PropertyBar"),
    i = e.getPosition("ThumbnailView"),
    o = e.getPosition("Window"),
    a = t.isShow ? 60 + t.width : 60,
    r = [i, n].find((function(e) {

        return !e.isModal  &&  e.top  <=  54  &&  e.top + e.height > 54  &&  e.left < o.width
    })),
s = r ? r.left - a - 16 : o.width - a - 16;
this.setPosition({

    left: a,
    maxWidth: s
})
}
}, {

key: "setPosition",
value: function(e) {

    var t = e.left,
    n = e.maxWidth,
    i = document.querySelector("#arc-array-params-setting-container");
    i  &&  (i.style.left = void 0  ! ==   t ? "".concat(t, "px") : "unset", i.style.maxWidth = void 0  ! ==   n ? "".concat(n, "px") : "unset"), d.HSApp.App.getApp().layoutMgr.update("arcArraySetting", {

        updateLeft: !0,
        left: t,
        maxWidth: n
    })
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = d.HSApp.App.getApp().layoutMgr;
    e.update("arcArraySetting", {

        display: "none"
    }), this.constrainId  &&  (e.removeConstrain("CatalogLib", this.constrainId), this.constrainId = void 0)
}
}, {

key: "positionChange",
value: function(e) {

    var t = e.isShow ? 60 + e.width : 60,
    n = document.querySelector("#arc-array-params-setting-container");
    n  &&  (n.style.left = "".concat(t, "px")), d.HSApp.App.getApp().layoutMgr.update("arcArraySetting", {

        updateLeft: !0,
        left: t
    })
}
}, {

key: "onAngleChange",
value: function(e) {

    var t, n;
    null   == =  (t = (n = this.props.data).updateParam)  ||  void 0   == =  t  ||  t.call(n, {

        angle: Number(e)
    })
}
}, {

key: "onNumberChange",
value: function(e) {

    var t, n;
    d.HSApp.App.getApp().cmdManager.receive("numchange", {

        number: e
    }), null   == =  (t = (n = this.props.data).updateParam)  ||  void 0   == =  t  ||  t.call(n, {

    arrayNum: Number(e)
})
}
}, {

key: "switchInputHandler",
value: function() {

    this.selectAngle ? this.numberInputRef.select() : this.angleInputRef.select(), this.selectAngle = !this.selectAngle
}
}, {

key: "onAngleEnter",
value: function(e, t) {

    if (!t) return this.angleInputRef.blur(), void this.angleInputRef.select();
    var n, i;
    this.onAngleChange(e), null   == =  (n = (i = this.props.data).onPreview)  ||  void 0   == =  n  ||  n.call(i)
}
}, {

key: "onNumberEnter",
value: function(e, t) {

    if (!t) return this.angleInputRef.blur(), void this.angleInputRef.select();
    var n, i;
    this.onNumberChange(e), null   == =  (n = (i = this.props.data).onPreview)  ||  void 0   == =  n  ||  n.call(i)
}
}, {

key: "numberValidator",
value: function(e) {

    var t = Number(e);
    return t > 1  &&  t < 21
}
}, {

key: "onChangeNum",
value: function(e) {

    this.numberValidator(e)  &&  this.onNumberChange(e)
}
}, {

key: "onKeyDown",
value: function(e) {

    switch (e.keyCode) {

        case d.HSApp.Util.Keyboard.KeyCodes.TAB:
        this.switchInputHandler(), e.preventDefault(), e.stopPropagation();
        break;
        case e.altKey  &&  d.HSApp.Util.Keyboard.KeyCodes.EQUALS:
        this.onChangeNum(this.props.data.num + 1), e.preventDefault(), e.stopPropagation();
        break;
        case e.altKey  &&  d.HSApp.Util.Keyboard.KeyCodes.DASH:
        this.onChangeNum(this.props.data.num - 1), e.preventDefault(), e.stopPropagation()
    }
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.data,
    n = t.angle,
    i = t.num,
    o = t.isShow,
    a = void 0   == =  o  ||  o,
    r = t.tip;
    return c.default.createElement("div", {

        className: "arc-array-params-card"
    }, a ? c.default.createElement("div", {

    className: "arc-array-params-input-card"
}, c.default.createElement("div", {

className: "arc-array-params-angle"
}, ResourceManager.getString("plugin_right_propertybar_room_angle"), c.default.createElement(u.NumberInput, {

ref: function(t) {

    return e.angleInputRef = t
},
value: n,
unit: "°",
onValueChange: function(t) {

    e.onAngleChange(t)
},
min: 0,
max: 360,
onKeyDown: function(t) {

    e.onKeyDown(t)
},
onEnter: function(t, n) {

    e.onAngleEnter(t, n)
},
autoFocus: this.selectAngle,
autoSelect: this.selectAngle
})), c.default.createElement("div", {

className: "arc-array-params-number"
}, ResourceManager.getString("sketch2d_array_number"), c.default.createElement(u.NumberInput, {

ref: function(t) {

    return e.numberInputRef = t
},
value: i,
unit: ResourceManager.getString("unitType_ge"),
min: 2,
max: 20,
validator: function(t) {

    return e.numberValidator(t)
},
onValueChange: function(t) {

    e.onNumberChange(t)
},
onKeyDown: function(t) {

    e.onKeyDown(t)
},
onEnter: function(t, n) {

    e.onNumberEnter(t, n)
}
})), c.default.createElement(u.SmartText, {

ellipseLine: 2,
ellipseLineIgnoreHeight: 2,
className: "arc-array-params-tip"
}, r)) : c.default.createElement("div", {

className: "arc-array-params-label"
}, r))
}
}])
}(c.default.Component)
}
