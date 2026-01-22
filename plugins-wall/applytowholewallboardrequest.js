/**
 * Module: ApplytoWholeWallBoardRequest
 * Original ID: 718998
 * Exports: ApplytoWholeWallBoardRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ApplytoWholeWallBoardRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return u(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? u(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function u(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function d(e, t, n) {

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
var g = HSCore.Util.Entity;
t.ApplytoWholeWallBoardRequest = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t))._positions = e.positions,
        n._dumpContext = e.dumpContext,
        n._app = e.app,
        n._basicContent = e.basicContent,
        n._contentHostsMap = new Map,
        n._rmContents = e.rmContents,
        n._rmCntHostsMap = e.rmCntHostsMap,
        n
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_generateNewContents",
        value: function() {

            var e, t = [],
            n = this._dumpContext.basicContentData,
            i = JSON.parse(JSON.stringify(n[0])),
            a = new Map,
            o = new Map,
            r = new Map,
            l = new Map,
            s = Object.assign(this._dumpContext, {

                version: "2.3",
                states: {
                },
            constraints: {
            },
        entities: {
        },
    materials: new Map,
    idGenerator: g.createIDGeneratorForClone(a, HSCore.Util.IDGeneratorType.Entity),
    materialIdGenerator: g.createIDGeneratorForClone(r, HSCore.Util.IDGeneratorType.Material),
    stateIdGenerator: g.createIDGeneratorForClone(o, HSCore.Util.IDGeneratorType.State),
    constraintIdGenerator: g.createIDGeneratorForClone(l, HSCore.Util.IDGeneratorType.Constraint)
}),
u = c(this._positions);
try {

    for (u.s(); !(e = u.n()).done;) {

        var d = e.value;
        if (d) {

            a.clear(), o.clear(), r.clear(), l.clear(), i.x = d.position.x, i.y = d.position.y, i.z = d.position.z, i.ZRotation = d.rotation, s.data[i.id] = i, s.productsMap.set(i.seekId, this._basicContent.metadata);
            var p = HSCore.Model.Entity.loadFromDump(i, s);
            this._contentHostsMap.set(p.ID, d.host), t.push(p)
        }
}
} catch (e) {

u.e(e)
} finally {

u.f()
}
return t
}
}, {

key: "_getContentSpec",
value: function(e, t) {

    return {

        content: e,
        host: this._contentHostsMap.get(e.ID),
        parent: t
    }
}
}, {

key: "_removeContents",
value: function(e) {

    var t, n = c(e);
    try {

        for (n.s(); !(t = n.n()).done;) {

            var i = t.value,
            a = HSCore.Util.Content.removeContent(i);
            i._host = a.host
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
HSApp.Selection.Manager.unselectAll()
}
}, {

key: "onUndo",
value: function() {

    var e = this;
    this._removeContents(this._contents), this._rmContents.forEach((function(t) {

        t.assignTo(null), t.assignTo(e._rmCntHostsMap.get(t.ID))
    })), this._addContents(this._rmContents)
}
}, {

key: "onRedo",
value: function() {

    var e = this;
    this._contents.forEach((function(t) {

        t.assignTo(null), t.assignTo(e._contentHostsMap.get(t.ID))
    })), this._addContents(this._contents), this._removeContents(this._rmContents)
}
}, {

key: "_addContents",
value: function(e) {

    var t, n = this._basicContent.getUniqueParent(),
    i = c(e);
    try {

        for (i.s(); !(t = i.n()).done;) {

            var a = t.value;
            n.hasChild(a)  &&  n.removeChild(a.ID), HSCore.Util.Content.addContent(this._getContentSpec(a, n))
        }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}, {

key: "onCommit",
value: function() {

    var e = this._generateNewContents();
    e  &&  e.length  &&  (this._contents = e, this._addContents(e))
}
}])
}(HSCore.Transaction.Request)
}
