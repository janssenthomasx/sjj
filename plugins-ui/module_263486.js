/**
 * Module: module_263486
 * Original ID: 263486
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(797560)),
a = i(n(684190)),
r = i(n(999944)),
s = n(434158),
l = n(439679);

function c(e, t) {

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

function u(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? c(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.default = function() {

    return (0, r.default)((function e() {

        (0, a.default)(this, e), this._arr = void 0, this._arr = s.handleFeedbackQueryDataArr
    }), [{

        key: "getQueryParamsData",
        value: function(e) {

            for (var t, n = HSApp.App.getApp(), i = e.module, o = e.productType, a = e.model, r = {

                env: i  ||  n.activeEnvironmentId,
                module: i,
                modelObj: {

                    text: "",
                    value: ""
                }
        }, s = this._arr, l = u(u({
    }, r), {
}, {

selected: null   == =  (t = n.selectionManager.selected())  ||  void 0   == =  t ? void 0 : t[0],
productType: o,
model: a
}), c = 0; c < s.length; c++) {

var d = s[c].fn(l);
if (s[c].callback  &&  s[c].callback(u({
}, l)), d) {

var p = d.env,
h = d.module,
f = d.modelObj;
r = {

    env: p  ||  r.env,
    module: h  ||  r.module,
    modelObj: null  !=  f  &&  f.value ? f : r.modelObj
}, l = u(u({
}, l), d)
}
}
return r
}
}, {

key: "addHandlingFeedbackEntryDataItem",
value: function(e) {

    this._arr.some((function(t) {

        return t.id   == =  e.id
    }))  ||  (this._arr.push(e), (0, l.insertSort)(this._arr))
}
}, {

key: "deleteFeedbackEntryDataItem",
value: function(e) {

    for (var t = this._arr, n = 0; n < t.length; n++) {

        t[n].id   == =  e  &&  this._arr.splice(n, 1)
    }
}
}, {

key: "getHandlingFeedbackEntryDataItem",
value: function() {

    return this._arr
}
}])
}()
}
