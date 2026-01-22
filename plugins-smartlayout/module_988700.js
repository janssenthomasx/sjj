/**
 * Module: module_988700
 * Original ID: 988700
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(592136)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(713688)),
u = o(n(690294)),
d = o(n(286787)),
p = o(n(294474)),
g = o(n(340840)),
m = o(n(963207)),
h = o(n(964165)),
f = o(n(500809)),
v = o(n(797311)),
y = o(n(266451)),
b = ["name",
    "itemGetter",
    "itemAddedCallback",
    "itemRemovedCallback"],
_ = ["submenu"],
S = ["toolbar",
    "path"];

function w(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var o,
        r,
        l;
        (0, i.default)(this, t);
        var s = e.name,
        c = e.itemGetter,
        u = e.itemAddedCallback,
        d = e.itemRemovedCallback,
        p = (0, a.default)(e, b);
        return (l = w(this, t, [s, n]))._itemGetter = c,
        l._itemAddedCallback = u,
        l._itemRemovedCallback = d,
        l.childItems = [],
        Object.assign(l.data, {

            label: "",
            labelIcon: "",
            icon: "",
            iconhover: "",
            lineType: "",
            hover: void 0,
            catagory: "",
            tooltip: "",
            isPressed: !1,
            firstTooltip: "",
            styleName: "",
            checkStatus: "all",
            onchange: HSCore.Util.Object.nullFunction
        }),
    l.setData(p),
    l.dataMouseEnter = null  ! ==   (o = null   == =  (r = l)  ||  void 0   == =  r  ||  null   == =  (r = r.data)  ||  void 0   == =  r ? void 0 : r.onMouseEnter)  &&  void 0  ! ==   o ? o : HSCore.Util.Object.nullFunction,
    l.data.onMouseEnter = l.onMouseEnter.bind(l),
    l
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "type",
        get: function() {

            return p.default.folder
        }
}, {

key: "hasBadgeDot",
get: function() {

    return !this.data.badge  &&  (!!this.data.hasBadgeDot  ||  this.childItems.some((function(e) {

        var t = e.data.badge;
        return !(!t  ||  !t.showDotOnParents)  ||  (e.data.hasBadgeDot  ||  !1)
    })))
}
}, {

key: "click",
value: function() {

    var e, n, o, a, i;
    this.isEnabled()  &&  (this.data.lock  &&  this.data.lock.lock(this), this.data.onclick  &&  this.data.onclick(), (e = t, n = "click", o = this, a = 3, i = (0, c.default)((0, s.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(o, e)
    } : i)([]))
}
}, {

key: "hasWarning",
get: function() {

    return !!this.data.hasWarning  ||  this.childItems.some((function(e) {

        return e.data.hasWarning  ||  !1
    }))
}
}, {

key: "hasChildPressed",
get: function() {

    return this.childItems.some((function(e) {

        return e.isPressed()
    }))
}
}, {

key: "onMouseEnter",
value: function() {

    if (this.data.firstTooltip  &&  this.setData({

        firstTooltip: ""
    }), this.data.defaultHoverFirstChild  &&  this.data  &&  this.childItems  &&  this.childItems[0]  &&  this.childItems[0].setData({

    hover: !0
}), this.parent  &&  this.parent.data.defaultHoverFirstChild)
for (var e = this.parent.childItems, t = 0; t < e.length; t++) e[t].name  ! ==   this.name ? e[t].setData({

    hover: !1
}) : e[t].setData({

hover: !0
});
this.dataMouseEnter()
}
}, {

key: "setChecked",
value: function() {

    if (this.data.isGroup) {

        var e = this.childItems.filter((function(e) {

            return e.data.visible
        })),
    t = this.childItems.filter((function(e) {

        return e.data.isChecked  &&  e.data.visible
    }));
t.length   == =  e.length ? this.setData({

    checkStatus: "all"
}) : 0   == =  t.length ? this.setData({

checkStatus: "none"
}) : this.setData({

checkStatus: "half-checked"
})
}
}
}, {

key: "expand",
value: function() {

    this.setData({

        hover: !0
    })
}
}, {

key: "collapse",
value: function() {

    this.setData({

        hover: !1
    })
}
}, {

key: "setPressed",
value: function(e) {

    this.setData({

        isPressed: e
    })
}
}, {

key: "setShowDynamicTooltip",
value: function(e) {

    this.setData({

        dynamicTooltip: e
    })
}
}, {

key: "getChild",
value: function(e) {

    return this.childItems.find((function(t) {

        return t.name   == =  e
    }))
}
}, {

key: "getAllChildren",
value: function() {

    return this.childItems
}
}, {

key: "_cancelRadioStatus",
value: function(e) {

    e  &&  this.childItems.forEach((function(t) {

        if ("radio"   == =  t.type) {

            if (t.data.groupId  ! ==   e) return;
            t.data.isChecked  &&  (t.data.isChecked = !1)
        }
}))
}
}, {

key: "add",
value: function(e) {

    if (e) {

        var t = this.childItems;
        "radio"   == =  e.type  &&  (e.cancelRadioStatus = this._cancelRadioStatus.bind(this));
        var n = -1;
        if (void 0  ! ==   e.order) n = t.findIndex((function(t) {

            return t.data.order > e.order
        }));
    else {

        var o = t[t.length - 1];
        o  &&  (e = Object.assign({
        }, e, {

        order: o.data.order
    }))
}
return -1   == =  n  &&  (n = this.childItems.length + 1), this._doInsert(n, e)
}
}
}, {

key: "insertBefore",
value: function(e, t) {

    return this._insert(e, t, !0)
}
}, {

key: "insertAfter",
value: function(e, t) {

    return this._insert(e, t, !1)
}
}, {

key: "remove",
value: function(e) {

    var t = this.childItems,
    n = t.findIndex((function(t) {

        return t.name   == =  e
    }));
if (-1  ! ==   n) {

    var o = t.splice(n, 1)[0];
    o.parent = void 0, this._changeCallback(), this._itemRemovedCallback(o, this)
}
}
}, {

key: "_insert",
value: function(e, t, n) {

    var o = this.childItems.findIndex((function(t) {

        return t.name   == =  e
    }));
if (-1   == =  o) return this.add(t);
var a = this.childItems[o],
i = Object.assign({
}, t, {

order: a.data.order
});
return n  ||  (o  +=  1), this._doInsert(o, i)
}
}, {

key: "_doInsert",
value: function(e, t) {

    var n = t.submenu,
    o = (0, a.default)(t, _),
    i = this._createItem(o);
    return this.childItems.splice(e, 0, i), i.parent = this, this._changeCallback(), this._itemAddedCallback(i, this), i.type   == =  p.default.folder  &&  n  &&  n.forEach((function(e) {

        return i.add(e)
    })), i
}
}, {

key: "_createItem",
value: function(e) {

    var n, o = e.toolbar,
    i = e.path,
    r = (0, a.default)(e, S);
    if (o  &&  i) {

        var l = this._itemGetter(i, o);
        if (!l) return;
        return this._createItemProxy(r, l)
    }
switch (r.type) {

    case p.default.folder:
    return new t(Object.assign({
    }, r, {

    itemGetter: this._itemGetter,
    itemAddedCallback: this._itemAddedCallback,
    itemRemovedCallback: this._itemRemovedCallback
}), this._changeCallback);
case p.default.image:
n = m.default;
break;
case p.default.checkbox:
n = h.default;
break;
case p.default.radio:
n = f.default;
break;
case p.default.divider:
n = v.default;
break;
case p.default.button:
default:
n = g.default
}
if (n) return new n(r, this._changeCallback)
}
}, {

key: "_createItemProxy",
value: function(e, n) {

    return new y.default(e, n, new t({

        name: "",
        itemGetter: this._itemGetter,
        itemAddedCallback: this._itemAddedCallback,
        itemRemovedCallback: this._itemRemovedCallback
    }, this._changeCallback), this._changeCallback)
}
}])
}(d.default)
}
