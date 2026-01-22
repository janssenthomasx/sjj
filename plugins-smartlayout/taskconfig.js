/**
 * Module: TaskConfig
 * Original ID: 584695
 * Exports: TaskConfig
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.TaskConfig = void 0;
var a = o(n(684190)),
i = o(n(999944));
t.TaskConfig = function() {

    function e() {

        (0, a.default)(this, e),
        this.description = void 0,
        this.taskCode = void 0,
        this.showWalkthrough = void 0,
        this.showWelcome = void 0,
        this.tips = void 0,
        this.isUpload = void 0
    }
return (0, i.default)(e, null, [{

        key: "load",
        value: function(t) {

            var n = new e;
            return n.description = t.description, n.taskCode = t.taskCode, n.showWalkthrough = t.showWalkthrough, n.showWelcome = t.showWelcome, n.tips = t.tips, n.isUpload = t.isUpload, n
        }
}])
}()
}
