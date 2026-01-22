/**
 * Module: Dimension
 * Original ID: 302716
 * Exports: Dimension
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Dimension = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(209922),
l = n(815362),
s = n(440461),
c = n(756288),
u = n(100834),
d = n(444387),
p = n(185445),
g = 30,
m = .8,
h = 30,
f = function() {

    return (0, i.default)((function e(t, n, o) {

        (0, a.default)(this, e), this.inputComponent = t, this.textItem = n, this._editable = o, this._editable ? this.textItem.hide() : this.inputComponent.hide()
    }), [{

        key: "setEditable",
        value: function(e, t) {

            this._editable  ! ==   e  &&  (this._editable = e, this.textItem.hide(), this.inputComponent.hide(), t  &&  (this._editable ? this.inputComponent.show() : this.textItem.show()))
        }
}, {

key: "editable",
get: function() {

    return this._editable
}
}, {

key: "show",
value: function() {

    this._editable ? this.inputComponent.show() : this.textItem.show()
}
}, {

key: "hide",
value: function() {

    this._editable ? this.inputComponent.hide() : this.textItem.hide()
}
}, {

key: "dispose",
value: function() {

    this.inputComponent.dispose(), this.textItem.dispose()
}
}])
}();
(t.Dimension = function() {

    function e(t, n, o) {

        var i, p, g, m = this;
        (0, a.default)(this, e), this._context = t, this._props = n, this._pathItem = void 0, this._pathShadowItem = void 0, this._inputObj = void 0, this._curve = void 0, this._setting = void 0, this._inputPosition = l.Vector2.O(), this._isShow = !0, this._onEnter = function(e, t) {

            var n;
            null  ! ==   (n = m._props)  &&  void 0  ! ==   n  &&  n.onEnter  &&  m._props.onEnter(e, t, m)
        }, this._onTab = function(e, t) {

        var n;
        null  ! ==   (n = m._props)  &&  void 0  ! ==   n  &&  n.onTab  &&  m._props.onTab(e, t, m)
    }, this._onKeyDown = function(e) {

    var t;
    null  ! ==   (t = m._props)  &&  void 0  ! ==   t  &&  t.onKeyDown  &&  m._props.onKeyDown(e)
}, this._pathShadowItem = new r.PathItem(t).attr(c.DimensionShadowAttr), this._pathShadowItem.marker(new d.MarkerItem(t, d.IMarkerType.DimensionShadow).getNode()), this._pathItem = new r.PathItem(t).attr(c.DimensionAttr), this._pathItem.marker(new d.MarkerItem(t, d.IMarkerType.Dimension).getNode()), this._setting = o  ||  {

offset: e.defaultSetting.offset,
offsetByScreen: e.defaultSetting.offsetByScreen
};
var h = !(null   == =  (i = this._props)  ||  void 0   == =  i  ||  !i.editable);
this._inputObj = new f(new s.InputBoxComp(t, {

    type: (null   == =  (p = this._props)  ||  void 0   == =  p ? void 0 : p.type)  ||  s.InputBoxType.Number,
    value: null   == =  (g = this._props)  ||  void 0   == =  g ? void 0 : g.value,
    onEnter: this._onEnter,
    onTab: this._onTab,
    onKeyDown: this._onKeyDown,
    show: h
}), new u.TextItem(t), h), this.hide()
}
return (0, i.default)(e, [{

        key: "supportActive",
        value: function() {

            return this.isShow  &&  this._inputObj.editable
        }
}, {

key: "updateData",
value: function(e) {

    var t = e.curve,
    n = e.offset,
    o = e.max;
    void 0  ! ==   n  &&  (this._setting.offset = n), void 0  ! ==   o  &&  this._inputObj.inputComponent.updateData({

        config: {

            max: o
        }
}), t  &&  (this._curve = t, this.update())
}
}, {

key: "updateProps",
value: function(e) {

    if (this._props) {

        var t = e.onTab,
        n = e.onEnter,
        o = e.onKeyDown,
        a = e.editable;
        void 0  ! ==   t  &&  (this._props.onTab = t), void 0  ! ==   n  &&  (this._props.onEnter = n), o  &&  (this._props.onKeyDown = o), void 0  ! ==   a  &&  (this.editable = a)
    } else this._props = e
}
}, {

key: "setInvalid",
value: function(e) {

    e ? (this._pathItem.attr(c.InvalidDimensionAttr), this._inputObj.textItem.attr(c.InvalidTextAttr)) : (this._pathItem.attr(c.DimensionAttr), this._inputObj.textItem.attr(c.TextAttr))
}
}, {

key: "editable",
set: function(e) {

    this._inputObj.setEditable(e, this._isShow)
}
}, {

key: "path",
set: function(e) {

    this.updateData({

        curve: e
    })
}
}, {

key: "curve",
get: function() {

    return this._curve
}
}, {

key: "isFocus",
get: function() {

    return this.canFocus  &&  this._inputObj.inputComponent.focus
}
}, {

key: "canFocus",
get: function() {

    return this._inputObj.editable
}
}, {

key: "inputPosition",
get: function() {

    return this._inputPosition
}
}, {

key: "isShow",
get: function() {

    return this._isShow
}
}, {

key: "inputBoxType",
get: function() {

    var e;
    return null   == =  (e = this._props)  ||  void 0   == =  e ? void 0 : e.type
}
}, {

key: "update",
value: function() {

    if (this._curve) {

        var t = this._setting.offset;
        void 0   == =  t  &&  (t = e.defaultSetting.offset);
        var n = this._getExtendCurve(this._curve, t);
        this._pathItem.path = n, this._pathShadowItem.path = n, this._inputObj.editable ? this._updateInputItem(n) : this._inputObj.textItem.setCurve(n)
    }
}
}, {

key: "focus",
value: function() {

    this.canFocus  &&  this._inputObj.inputComponent.updateData({

        focus: !0
    })
}
}, {

key: "blur",
value: function() {

    this.canFocus  &&  this._inputObj.inputComponent.updateData({

        focus: !1
    })
}
}, {

key: "show",
value: function() {

    this._isShow  ||  (this._isShow = !0, this._pathItem.show(), this._pathShadowItem.show(), this._inputObj.show())
}
}, {

key: "hide",
value: function() {

    this._isShow  &&  (this._isShow = !1, this._pathItem.hide(), this._pathShadowItem.hide(), this._inputObj.hide())
}
}, {

key: "dispose",
value: function() {

    this._pathItem.dispose(), this._pathShadowItem.dispose(), this._inputObj.dispose()
}
}, {

key: "_getExtendCurve",
value: function(e, t) {

    var n = t;
    this._setting.offsetByScreen  &&  (n  /=  HSApp.View.SVG.Util.ModelToScreenFactor(this._context));
    var o = e.clone();
    if (o.isArc2d()) {

        var a = o.getRadius();
        o.setA(a + n), o.setB(a + n)
    } else o.offset(n);
return o
}
}, {

key: "_updateInputItem",
value: function(e) {

    var t = this._getFitMiddlePoint(e);
    this._inputPosition = t, this._inputObj.inputComponent.updateData({

        position: t,
        value: e.isArc2d() ? this._getArcAngle(e) : e.getLength() * (0, p.getUnitParam)(),
        config: {

            precision: -Math.log10((0, p.getUnitParam)() / 1e3)
        }
})
}
}, {

key: "_getFitMiddlePoint",
value: function(e) {

    var t, n, o = e.getMidPt(),
    a = h;
    if (e instanceof l.Arc2d ? (t = g, n = this._getArcAngle(e)) : e instanceof l.Line2d  &&  (t = m, n = e.getLength()), void 0   == =  t  ||  void 0   == =  n  ||  n  >=  t) return o;
    var i = (-a / t * n + a) / HSApp.View.SVG.Util.ModelToScreenFactor(this._context);
    if (e instanceof l.Arc2d) {

        var r = o.subtracted(e.getCenter());
        return e.getCenter().added(r.normalized().multiplied(r.getLength() + i))
    }
var s = e.clone();
return s.offset(this._setting.offset > 0 ? i : -i), s.getMidPt()
}
}, {

key: "_getArcAngle",
value: function(e) {

    return 180 * e.getRange().getLength() / Math.PI
}
}], [{

key: "sort",
value: function(e) {

    e.sort((function(e, t) {

        return l.MathUtil.isNearlyEqual(e.inputPosition.y, t.inputPosition.y) ? e.inputPosition.x - t.inputPosition.x : t.inputPosition.y - e.inputPosition.y
    }))
}
}, {

key: "getNextDimension",
value: function(t, n) {

    var o = t.filter((function(e) {

        return e.supportActive()
    }));
if (o.length) {

    e.sort(o);
    var a = o.findIndex((function(e) {

        return e   == =  n
    }));
return a  >=  0 ? o[(a + 1) % o.length] : o[0]
}
}
}])
}()).defaultSetting = {

offset: 24,
offsetByScreen: !0
}
}
