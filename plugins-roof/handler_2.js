/**
 * Module: Handler
 * Original ID: 642151
 * Exports: Handler
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Handler = void 0;
var r = a(n(420799)),
o = a(n(684190)),
i = a(n(999944)),
s = n(228419);
t.Handler = function() {

    return (0, i.default)((function e(t, n) {

        (0, o.default)(this, e), this.items = void 0, this._enable = void 0, this.nextRun = void 0, this._app = t, this._dependencies = n, this.items = [], this.nextRun = null, this._enable = !0
    }), [{

        key: "addItem",
        value: function(e, t, n) {

            var a = this;
            this.items.push({

                getRenderItem: function() {

                    return e.getRenderItem()
                },
            _item: e,
            posType: t  ||  "right",
            order: e.order,
            id: n  ||  ""
        }), this.nextRun  ||  (this.nextRun = setTimeout((function() {

        a._render()
    }), 0))
}
}, {

key: "updateItemById",
value: function(e, t) {

    var n = this,
    a = this.items.findIndex((function(e) {

        return e.id   == =  t
    })),
r = {

    getRenderItem: function() {

        return e.getRenderItem()
    },
_item: e,
posType: this.items[a].posType  ||  "right",
order: e.order,
id: t  ||  ""
};
this.items.splice(a, 1, r), this.nextRun  ||  (this.nextRun = setTimeout((function() {

    n._render()
}), 0))
}
}, {

key: "updateStateById",
value: function(e, t) {

    var n, a, r = this.getItemById(e);
    null  ==  r  ||  null   == =  (n = r._item)  ||  void 0   == =  n  ||  null   == =  (a = n.setState)  ||  void 0   == =  a  ||  a.call(n, t)
}
}, {

key: "getItemById",
value: function(e) {

    return this.items.find((function(t) {

        return t.id   == =  e
    }))
}
}, {

key: "removeItemById",
value: function(e) {

    var t = this;
    this.items = this.items.filter((function(t) {

        return t.id  ! ==   e
    })), this.nextRun  ||  (this.nextRun = setTimeout((function() {

    t._render()
}), 0))
}
}, {

key: "removeItem",
value: function(e) {

    var t = this;
    this.items = this.items.filter((function(t) {

        return t.posType  ! ==   e
    })), this.nextRun  ||  (this.nextRun = setTimeout((function() {

    t._render()
}), 0))
}
}, {

key: "_render",
value: function() {

    this._enable  &&  (this.nextRun  &&  (clearTimeout(this.nextRun), this.nextRun = void 0), s.UI.render(this.items))
}
}, {

key: "setPageHeaderReadonlyMode",
value: function(e, t) {

    var n, a = this,
    o = ["privacy", "TeachingAbilityButton", "help"];
    e  &&  (t ? (n = o).push.apply(n, (0, r.default)(e)) : o = e);
    this.items.forEach((function(e) {

        -1  ! ==   o.findIndex((function(t) {

            return e.id   == =  t
        })) ? e.disabled = !0 : e.disabled = !1
})), this.nextRun  ||  (this.nextRun = setTimeout((function() {

a._render()
}), 0))
}
}, {

key: "setPageHeaderEditMode",
value: function() {

    var e = this;
    this.items.forEach((function(e) {

        e.disabled = !1
    })), this.nextRun  ||  (this.nextRun = setTimeout((function() {

    e._render()
}), 0))
}
}])
}()
}
