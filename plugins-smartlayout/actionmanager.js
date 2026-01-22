/**
 * Module: ActionManager
 * Original ID: 457433
 * Exports: ActionManager
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ActionManager = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = n(786073),
s = n(955821),
c = n(116348),
u = n(369614);

function d(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function p(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? d(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : d(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}
t.ActionManager = function() {

    return (0, r.default)((function e() {

        (0, i.default)(this, e), this._currentAction = void 0
    }), [{

        key: "execute",
        value: function(e, t) {

            switch (this.cancel(), e) {

                case "communityInspiration":
                this._currentAction = new l.CommunityInspirationAction;
                break;
                case "aiModelerUpload":
                case "aiMoodboardUpload":
                case "aiMaterial":
                this._currentAction = new s.AIModelerAction;
                break;
                case "applyAIMoodBoard":
                this._currentAction = new u.ApplyAIMoodBoard;
                break;
                case "specialTopicModel":
                this._currentAction = new c.SpecialTopicModel
            }
        this._currentAction  &&  (this._currentAction.manager = this, this._currentAction.onExecute(p(p({
        }, t  ||  {
    }), {
}, {

actionType: e
})))
}
}, {

key: "complete",
value: function() {

    this._currentAction  &&  (this._currentAction.onComplete(), this._currentAction = void 0)
}
}, {

key: "cancel",
value: function() {

    this._currentAction  &&  (this._currentAction.onCancel(), this._currentAction = void 0)
}
}])
}()
}
