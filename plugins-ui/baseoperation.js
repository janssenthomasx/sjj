/**
 * Module: BaseOperation
 * Original ID: 75631
 * Exports: BaseOperation
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BaseOperation = void 0,
Object.defineProperty(t, "ICopilotMessage", {

    enumerable: !0,
    get: function() {

        return s.ICopilotMessage
    }
}),
Object.defineProperty(t, "OperationId", {

    enumerable: !0,
    get: function() {

        return s.OperationId
    }
});
var o = i(n(684190)),
a = i(n(999944)),
r = n(518193),
s = n(463412),
l = n(901869);
t.BaseOperation = function() {

    return (0, a.default)((function e() {

        (0, o.default)(this, e), this._scb = void 0, this._fcb = void 0, this._pcb = void 0, this._selectionQuery = void 0, this.app = void 0, this.app = r.HSApp.App.getApp()
    }), [{

        key: "execute",
        value: function(e, t, n, i, o) {

            this._scb = t, this._fcb = n, this._pcb = o, this._selectionQuery = i, this.onExecute(e)
        }
}, {

key: "onQuerySelection",
value: function(e, t, n, i) {

    this._selectionQuery(e, t, n, i)
}
}, {

key: "onStart",
value: function(e) {

    this._scb(e)
}
}, {

key: "onFinish",
value: function(e, t, n) {

    this._fcb(e, t, n), this.cleanup()
}
}, {

key: "onProcess",
value: function(e) {

    this._pcb(e)
}
}, {

key: "checkCommandSupport",
value: function() {

    var e, t;
    return !(this.app.activeEnvironmentId  ! ==   HSFPConstants.Environment.Default  ||  null  ! ==   (e = this.app.pluginManager.getPlugin("hsw.plugin.renderImageBrowserPlugin.Plugin"))  &&  void 0  ! ==   e  &&  null  ! ==   (t = e.getIsInImageBrowserEnv)  &&  void 0  ! ==   t  &&  t.call(e))
}
}, {

key: "isAIMode",
value: function() {

    return (0, l.isAIMode)()
}
}, {

key: "cleanup",
value: function() {
}
}], [{

key: "getId",
value: function() {

    return s.OperationId.Others
}
}, {

key: "getRecommendedOperationTypes",
value: function(e) {

    return s.RecommendedOperationTypes[e]  ||  s.RecommendedOperationTypes[s.OperationId.Others]
}
}, {

key: "createMockMessage",
value: function() {

    return {

        operationType: s.OperationId.Others,
        priority: 0,
        required: !0,
        reply: "mock op"
    }
}
}])
}()
}
