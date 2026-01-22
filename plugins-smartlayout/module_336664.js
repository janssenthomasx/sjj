/**
 * Module: module_336664
 * Original ID: 336664
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944));
n(135006);
var r = o(n(988700));
t.default = function() {

    return (0, i.default)((function e(t, n, o, i) {

        var l = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4];
        (0, a.default)(this, e), this.name = t, this._isInDefaultEnv = l, this.pathDictionary = this.initPathDictionary(i), this.signalItemAdded = new HSCore.Util.Signal(this), this.signalItemRemoved = new HSCore.Util.Signal(this);
        var s = this._root = new r.default({

            name: t,
            itemGetter: o,
            itemAddedCallback: this._onItemAdded.bind(this),
            itemRemovedCallback: this._onItemRemoved.bind(this)
        }, n);
    i  &&  i.forEach((function(e) {

        return s.add(e)
    }))
}), [{

    key: "initPathDictionary",
    value: function(e) {

        var t = this,
        n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "",
        o = {
        };
    return Array.isArray(e) ? (e.forEach((function(e) {

        var a = e.settingKey,
        i = e.name,
        r = e.submenu,
        l = n ? n + "/" + i : i;
        o[a] = l, r  &&  Object.assign(o, t.initPathDictionary(r, l))
    })), o) : {
}
}
}, {

key: "addSettingKeyToDictionary",
value: function(e, t) {

    var n = this,
    o = e.name,
    a = e.settingKey,
    i = e.submenu,
    r = t + "/" + e.name;
    o  &&  a  &&  (this.pathDictionary[a] = r), Array.isArray(i)  &&  i.forEach((function(e) {

        n.addSettingKeyToDictionary(e, r)
    }))
}
}, {

key: "show",
value: function() {

    this._root.show()
}
}, {

key: "hide",
value: function() {

    this._root.hide()
}
}, {

key: "getRoot",
value: function() {

    return this._root
}
}, {

key: "getItem",
value: function(e) {

    var t = this._root;
    return e ? (e.split("/").forEach((function(e) {

        e  &&  t  &&  (t = t.getChild(e))
    })), t) : t
}
}, {

key: "getItemBySettingKey",
value: function(e) {

    if (e) {

        var t = this.pathDictionary[e];
        if (t) return this.getItem(t)
    }
}
}, {

key: "addItem",
value: function(e, t) {

    var n = this.getItem(t);
    if (n) return this.addSettingKeyToDictionary(e, t), n.add(e)
}
}, {

key: "removeItem",
value: function(e) {

    if (e) {

        var t = e.split("/"),
        n = t.pop(),
        o = t.join("/"),
        a = this.getItem(o);
        if (a) {

            for (var i in this.pathDictionary)
            if (this.pathDictionary[i]   == =  i) {

                this.pathDictionary[i] = void 0;
                break
            }
        a.remove(n)
    }
}
}
}, {

key: "isInDefaultEnv",
value: function() {

    return this._isInDefaultEnv
}
}, {

key: "_onItemAdded",
value: function(e, t) {

    this.signalItemAdded.dispatch({

        addedItem: e,
        folder: t
    })
}
}, {

key: "_onItemRemoved",
value: function(e, t) {

    this.signalItemRemoved.dispatch({

        removedItem: e,
        folder: t
    })
}
}])
}()
}
