/**
 * Module: module_375483
 * Original ID: 375483
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(558094));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r) {

        var l;
        return (0, o.default)(this, t),
        (l = u(this, t, [e, n, a, i, r])).isTemplate = r  &&  r.isTemplate,
        l.colorDef = c.default,
        l
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_updateSelectionStatus",
        value: function() {

            if (this.element) {

                var e = this.getColorStyle();
                this._updateColorStyle(e)
            }
    }
}, {

key: "_updateColorStyle",
value: function(e) {

    var t = e.color,
    n = e.lightColor,
    a = e.fillColor;
    this._updateAttributeToShape("stroke", t, (function(e) {

        return !e.hasAttribute("hsw-stroke-plan")
    })), n  &&  this._updateAttributeToShape("stroke", n, (function(e) {

    return e.hasAttribute("hsw-stroke-plan")  &&  "light"   == =  e.getAttribute("hsw-stroke-plan")
})), a  &&  this._updateAttributeToShape("fill", a, (function(e) {

return !e.hasAttribute("hsw-stroke-plan")
}))
}
}, {

key: "_insertNodeFromResourceById",
value: function(e, t) {

    var n = this;
    this.resourceUrl  &&  this._getResourceDoc().then((function(a) {

        var o = a.getElementById(t);
        o  &&  (e.appendChild(o.cloneNode(!0)), n.onViewBoxChanged(), n.draw())
    }))
}
}, {

key: "getColorStyle",
value: function() {

    var e, t = this.colorDef;
    return this.isTemplate ? e = t.Template : this.entity.isFlagOn(HSCore.Model.ContentFlagEnum.replace) ? e = t.Replace : (e = t.Normal, this._isHoverOn  &&  (e = t.NormalHover)), e
}
}, {

key: "bindCommand",
value: function() {

    var e = this.context,
    t = this,
    n = this.element;
    assert(n, "should have a base element available before binding commands to");
    var a = new HSApp.View.SVG.Events.Hook(n, this.entity, this.context);
    this._eventHooks.push(a), a.mouseover((function(n) {

        t.isTemplate  ||  (t._isHoverOn = !0, e.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.pointer), t.draw())
    })).mouseout((function(n) {

    t.isTemplate  ||  (t._isHoverOn = !1, e.cursorStatus.setCurrentStatus(HSApp.View.CursorEnum.default), t.draw())
}))
}
}])
}(HSApp.View.SVG.Opening)
}
