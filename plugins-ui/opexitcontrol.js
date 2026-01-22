/**
 * Module: OpExitControl
 * Original ID: 183536
 * Exports: OpExitControl
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpExitControl = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = n(75631);

function u(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.OpExitControl = function(e) {

    function t() {

        return (0, o.default)(this, t),
        u(this, t)
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function(e) {

            if (0   == =  e.isQuestionTone) {

                var n = document.querySelector("#renderImageBrowser .ribpCommonHeader .back-button");
                if (n  &&  n.click(), setTimeout((function() {

                    var e = document.querySelector("#renderImageBrowser .ribpGridHeader .back-container");
                    e  &&  e.click()
                }), 10), "render"   == =  this.app.activeEnvironmentId) this.app.pluginManager.getPlugin("hsw.plugin.render.Plugin").exitRenderEnvironment();
            e.isFuncDone = !0;
            var i = t.getRecommendedOperationTypes(t.getId());
            e.recommendedOperationTypes = i
        }
    this.onFinish("success", e.reply, e)
}
}], [{

key: "getId",
value: function() {

    return c.OperationId.Exit
}
}])
}(c.BaseOperation)
}
