/**
 * Module: ConnectMoldingRequest
 * Original ID: 575302
 * Exports: ConnectMoldingRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ConnectMoldingRequest = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589);

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.ConnectMoldingRequest = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = d(this, t)).moldings = void 0,
        n.newMolding = void 0,
        n.moldings = e,
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "connectMolding",
        value: function() {

            if (this.newMolding = this.mergeMoldings(this.moldings), this.newMolding) {

                var e = this.moldings[0].parent;
                this.moldings.forEach((function(t) {

                    return e.removeMolding(t)
                })), this.newMolding.host = e, e.addMolding(this.newMolding)
        }
}
}, {

key: "mergeMoldings",
value: function(e) {

    var t;
    switch (e[0].type) {

        case c.HSCore.Model.MoldingTypeEnum.Baseboard:
        t = c.HSCore.Util.Molding.mergeBaseboard(e[0], e[1]);
        break;
        case c.HSCore.Model.MoldingTypeEnum.Cornice:
        t = c.HSCore.Util.Molding.mergeCornice(e[0], e[1])
    }
return t
}
}, {

key: "onCommit",
value: function() {

    var e, n, a, r, o;
    this.connectMolding(), (e = t, n = "onCommit", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? e.prototype : e), n, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(a, e)
    } : o)([])
}
}, {

key: "getNewMolding",
value: function() {

    return this.newMolding
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "连接分线"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.FaceOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
