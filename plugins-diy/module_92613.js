/**
 * Module: module_92613
 * Original ID: 92613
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
r = a(n(689077)),
l = a(n(210320)),
s = n(960638);
t.default = function() {

    return (0, i.default)((function e(t, n) {

        (0, o.default)(this, e), this._app = t.app, this._cmdMgr = this._app.cmdManager, this._registerRequests(this._app.transManager), this._registerProcessors()
    }), [{

        key: "_registerRequests",
        value: function(e) {

            e.register([
                [r.default.AdjustContentOnCounterTop, l.default]
            ])
    }
}, {

key: "_registerProcessors",
value: function() {

    (0, s.addPAssemblyProcessors)()
}
}])
}()
}
