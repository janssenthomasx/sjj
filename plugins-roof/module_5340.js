/**
 * Module: module_5340
 * Original ID: 5340
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(592136)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(693635)),
d = a(n(681226)),
p = a(n(617960)),
f = a(n(438335)),
g = a(n(506043)),
h = ["name",
    "itemGetter",
    "itemAddedCallback",
    "itemRemovedCallback"],
v = ["submenu"],
m = ["helpbar",
    "path"];

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        (0, o.default)(this, t);
        var i = e.name,
        s = e.itemGetter,
        l = e.itemAddedCallback,
        u = e.itemRemovedCallback,
        c = (0, r.default)(e, h);
        return (a = y(this, t, [i, n]))._itemGetter = s,
        a._itemAddedCallback = l,
        a._itemRemovedCallback = u,
        a.childItems = [],
        Object.assign(a.data, {

            label: "",
            icon: "",
            isPressed: !1
        }),
    a.setData(c),
    a
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "type",
        get: function() {

            return d.default.folder
        }
}, {

key: "hasBadgeDot",
get: function() {

    return !this.data.badge  &&  this.childItems.some((function(e) {

        var t = e.data.badge;
        return !(!t  ||  !t.showDotOnParents)  ||  e.type   == =  d.default.folder  &&  e.hasBadgeDot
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

key: "setPressed",
value: function(e) {

    this.setData({

        isPressed: e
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

key: "add",
value: function(e) {

    if (e) {

        var t = this.childItems,
        n = -1;
        if (void 0  ! ==   e.order) n = t.findIndex((function(t) {

            return t.data.order > e.order
        }));
    else {

        var a = t[t.length - 1];
        a  &&  (e = Object.assign({
        }, e, {

        order: a.data.order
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

    var a = t.splice(n, 1)[0];
    a.parent = void 0, this._itemRemovedCallback(a, this)
}
}
}, {

key: "showItem",
value: function(e) {

    var t = this.childItems.find((function(t) {

        return t.name   == =  e
    }));
t  &&  t.show()
}
}, {

key: "hideItem",
value: function(e) {

    var t = this.childItems.find((function(t) {

        return t.name   == =  e
    }));
t  &&  t.hide()
}
}, {

key: "_insert",
value: function(e, t, n) {

    var a = this.childItems.findIndex((function(t) {

        return t.name   == =  e
    }));
if (-1   == =  a) return this.add(t);
var r = this.childItems[a],
o = Object.assign({
}, t, {

order: r.data.order
});
return n  ||  (a  +=  1), this._doInsert(a, o)
}
}, {

key: "_doInsert",
value: function(e, t) {

    var n = t.submenu,
    a = (0, r.default)(t, v),
    o = this._createItem(a);
    return this.childItems.splice(e, 0, o), o.parent = this, this._itemAddedCallback(o, this), o.type   == =  d.default.folder  &&  n  &&  n.forEach((function(e) {

        return o.add(e)
    })), o
}
}, {

key: "_createItem",
value: function(e) {

    e.helpbar, e.path;
    var n, a = (0, r.default)(e, m);
    switch (a.type) {

        case d.default.folder:
        return new t(Object.assign({
        }, a, {

        itemGetter: this._itemGetter,
        itemAddedCallback: this._itemAddedCallback,
        itemRemovedCallback: this._itemRemovedCallback
    }), this._changeCallback);
case d.default.divider:
n = f.default;
break;
case d.default.searchbox:
n = g.default;
break;
case d.default.button:
default:
n = p.default
}
if (n) return new n(a, this._changeCallback)
}
}])
}(c.default)
}
